'use client';

import { Layout, Row, Col, Space } from 'antd';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons';
import Link from 'next/link';

const { Footer: AntFooter } = Layout;

export function Footer() {
  return (
    <AntFooter className="bg-[#001529] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Row gutter={[32, 32]}>
          <Col xs={24} md={8}>
            <h4 className="text-xl font-semibold text-white mb-4">
              РемонтПро
            </h4>
            <p className="text-gray-300">
              Профессиональный ремонт квартир в Москве под ключ.
              Качественные работы, гарантия результата.
            </p>
          </Col>
          <Col xs={24} md={8}>
            <h5 className="text-lg font-semibold text-white mb-4">
              Навигация
            </h5>
            <Space orientation="vertical" size="small">
              <Link href="/services" className="text-gray-300 hover:text-white">
                Услуги
              </Link>
              <Link href="/blog" className="text-gray-300 hover:text-white">
                Блог
              </Link>
              <Link href="/reviews" className="text-gray-300 hover:text-white">
                Отзывы
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white">
                О нас
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-white">
                Контакты
              </Link>
            </Space>
          </Col>
          <Col xs={24} md={8}>
            <h5 className="text-lg font-semibold text-white mb-4">
              Контакты
            </h5>
            <Space orientation="vertical" size="middle">
              <Space>
                <PhoneOutlined className="text-gray-300" />
                <span className="text-gray-300">+7 (495) 123-45-67</span>
              </Space>
              <Space>
                <MailOutlined className="text-gray-300" />
                <span className="text-gray-300">info@remontpro.ru</span>
              </Space>
              <Space>
                <EnvironmentOutlined className="text-gray-300" />
                <span className="text-gray-300">Москва, ул. Примерная, д. 1</span>
              </Space>
            </Space>
          </Col>
        </Row>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center">
          <span className="text-gray-400">
            © {new Date().getFullYear()} РемонтПро. Все права защищены.
          </span>
          <div className="mt-2">
            <Link href="/privacy" className="text-gray-400 hover:text-white mr-4">
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </AntFooter>
  );
}
