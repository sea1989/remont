import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import axios from 'axios';
import { CreateRequestDto } from './dto/create-request.dto';

@Injectable()
export class RequestsService {
  private readonly logger = new Logger(RequestsService.name);
  private transporter: nodemailer.Transporter | null = null;

  constructor(private configService: ConfigService) {
    this.initializeEmailTransporter();
  }

  private initializeEmailTransporter() {
    const emailHost = this.configService.get<string>('EMAIL_HOST');
    const emailUser = this.configService.get<string>('EMAIL_USER');
    const emailPass = this.configService.get<string>('EMAIL_PASS');

    if (emailHost && emailUser && emailPass) {
      this.transporter = nodemailer.createTransport({
        host: emailHost,
        port: this.configService.get<number>('EMAIL_PORT', 587),
        secure: false,
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });
      this.logger.log('Email transporter initialized');
    } else {
      this.logger.warn('Email configuration not provided, email sending disabled');
    }
  }

  async sendRequest(createRequestDto: CreateRequestDto): Promise<{ success: boolean; message: string }> {
    const results = await Promise.allSettled([
      this.sendEmail(createRequestDto),
      this.sendTelegram(createRequestDto),
    ]);

    const emailSuccess = results[0].status === 'fulfilled' && results[0].value;
    const telegramSuccess = results[1].status === 'fulfilled' && results[1].value;

    if (emailSuccess || telegramSuccess) {
      return {
        success: true,
        message: 'Заявка успешно отправлена',
      };
    }

    return {
      success: false,
      message: 'Не удалось отправить заявку. Попробуйте позже.',
    };
  }

  private async sendEmail(dto: CreateRequestDto): Promise<boolean> {
    if (!this.transporter) {
      return false;
    }

    try {
      const emailUser = this.configService.get<string>('EMAIL_USER');
      const mailOptions = {
        from: emailUser,
        to: emailUser,
        subject: `Новая заявка с сайта: ${dto.name}`,
        html: `
          <h2>Новая заявка с сайта</h2>
          <p><strong>Имя:</strong> ${dto.name}</p>
          <p><strong>Телефон:</strong> ${dto.phone}</p>
          <p><strong>Email:</strong> ${dto.email}</p>
          ${dto.serviceSlug ? `<p><strong>Услуга:</strong> ${dto.serviceSlug}</p>` : ''}
          ${dto.message ? `<p><strong>Сообщение:</strong><br>${dto.message}</p>` : ''}
          <p><strong>Дата:</strong> ${new Date().toLocaleString('ru-RU')}</p>
        `,
      };

      await this.transporter.sendMail(mailOptions);
      this.logger.log('Email sent successfully');
      return true;
    } catch (error) {
      this.logger.error('Failed to send email:', error);
      return false;
    }
  }

  private async sendTelegram(dto: CreateRequestDto): Promise<boolean> {
    const botToken = this.configService.get<string>('TELEGRAM_BOT_TOKEN');
    const chatId = this.configService.get<string>('TELEGRAM_CHAT_ID');

    if (!botToken || !chatId) {
      return false;
    }

    try {
      const text = `
🆕 *Новая заявка с сайта*

👤 *Имя:* ${dto.name}
📞 *Телефон:* ${dto.phone}
📧 *Email:* ${dto.email}
${dto.serviceSlug ? `🛠 *Услуга:* ${dto.serviceSlug}` : ''}
${dto.message ? `\n💬 *Сообщение:*\n${dto.message}` : ''}

📅 *Дата:* ${new Date().toLocaleString('ru-RU')}
      `.trim();

      await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        chat_id: chatId,
        text: text,
        parse_mode: 'Markdown',
      });

      this.logger.log('Telegram message sent successfully');
      return true;
    } catch (error) {
      this.logger.error('Failed to send Telegram message:', error);
      return false;
    }
  }
}
