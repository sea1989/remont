import { Metadata } from 'next';
import { Row, Col, Card, Space } from 'antd';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { ContactForm } from '@/components/forms/ContactForm';
import { SchemaOrg } from '@/components/seo/SchemaOrg';

export const metadata: Metadata = {
  title: 'Контакты - РемонтПро | Связаться с нами в Москве',
  description: 'Свяжитесь с нами для консультации по ремонту квартир в Москве. Телефон, email, адрес офиса. Бесплатный выезд замерщика.',
};

const localBusinessSchema = {
  name: 'РемонтПро',
  description: 'Профессиональный ремонт квартир в Москве под ключ',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Примерная, д. 1',
    addressLocality: 'Москва',
    addressCountry: 'RU',
    postalCode: '101000',
  },
  telephone: '+7 (495) 123-45-67',
  email: 'info@remontpro.ru',
  url: 'https://remontpro.ru',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
};

export default function ContactPage() {
  return (
    <>
      <SchemaOrg type="LocalBusiness" data={localBusinessSchema} />
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">
            Свяжитесь с нами
          </h1>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Card>
                <h3 className="text-2xl font-semibold mb-6">
                  Контактная информация
                </h3>
                <Space orientation="vertical" size="large" className="w-full">
                  <div>
                    <PhoneOutlined className="text-[#1890ff] text-xl mr-3" />
                    <span className="text-lg">
                      <a href="tel:+74951234567" className="text-gray-700 hover:text-[#1890ff]">
                        +7 (495) 123-45-67
                      </a>
                    </span>
                  </div>
                  <div>
                    <MailOutlined className="text-[#1890ff] text-xl mr-3" />
                    <span className="text-lg">
                      <a href="mailto:info@remontpro.ru" className="text-gray-700 hover:text-[#1890ff]">
                        info@remontpro.ru
                      </a>
                    </span>
                  </div>
                  <div>
                    <EnvironmentOutlined className="text-[#1890ff] text-xl mr-3" />
                    <span className="text-lg text-gray-700">
                      Москва, ул. Примерная, д. 1
                    </span>
                  </div>
                  <div>
                    <ClockCircleOutlined className="text-[#1890ff] text-xl mr-3" />
                    <span className="text-lg text-gray-700">
                      Пн-Пт: 9:00 - 18:00
                      <br />
                      Сб-Вс: Выходной
                    </span>
                  </div>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card>
                <h3 className="text-2xl font-semibold mb-6">
                  Оставить заявку
                </h3>
                <p className="mb-6 text-gray-600">
                  Заполните форму ниже, и мы свяжемся с вами в ближайшее время для бесплатной консультации.
                </p>
                <ContactForm />
              </Card>
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
}
