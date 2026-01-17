'use client';

import { Form, Input, Button, message } from 'antd';
import { UserOutlined, PhoneOutlined, MailOutlined, MessageOutlined } from '@ant-design/icons';

interface ServiceRequestFormData {
  name: string;
  phone: string;
  email: string;
  message?: string;
  serviceSlug?: string;
}

interface ServiceRequestFormProps {
  serviceSlug?: string;
}

export function ServiceRequestForm({ serviceSlug }: ServiceRequestFormProps) {
  const [form] = Form.useForm();

  const onFinish = async (values: ServiceRequestFormData) => {
    try {
      const response = await fetch('http://localhost:3001/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...values,
          serviceSlug,
        }),
      });

      const result = await response.json();

      if (result.success) {
        message.success(result.message || 'Заявка успешно отправлена!');
        form.resetFields();
      } else {
        message.error(result.message || 'Произошла ошибка при отправке заявки');
      }
    } catch (error) {
      message.error('Произошла ошибка при отправке заявки. Попробуйте позже.');
      console.error('Form submission error:', error);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      size="large"
    >
      <Form.Item
        name="name"
        label="Ваше имя"
        rules={[{ required: true, message: 'Пожалуйста, введите ваше имя' }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Иван Иванов" />
      </Form.Item>

      <Form.Item
        name="phone"
        label="Телефон"
        rules={[
          { required: true, message: 'Пожалуйста, введите ваш телефон' },
          { pattern: /^[\d\s\-\+\(\)]+$/, message: 'Введите корректный номер телефона' },
        ]}
      >
        <Input prefix={<PhoneOutlined />} placeholder="+7 (495) 123-45-67" />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Пожалуйста, введите ваш email' },
          { type: 'email', message: 'Введите корректный email адрес' },
        ]}
      >
        <Input prefix={<MailOutlined />} placeholder="example@mail.ru" />
      </Form.Item>

      <Form.Item name="message" label="Сообщение">
        <Input.TextArea
          rows={4}
          placeholder="Расскажите о вашем проекте..."
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block size="large">
          Отправить заявку
        </Button>
      </Form.Item>
    </Form>
  );
}
