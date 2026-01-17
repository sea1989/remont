'use client';

import { Row, Col, Typography } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

const { Title } = Typography;

const advantages = [
  'Опыт работы более 10 лет',
  'Бесплатный выезд замерщика',
  'Прозрачная смета без скрытых платежей',
  'Поэтапная оплата работ',
  'Гарантия 2 года на все виды работ',
  'Современные материалы и технологии',
];

export function AdvantagesSection() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <Title level={2} className="text-center mb-12">
          Почему выбирают нас
        </Title>
        <Row justify="center">
          <Col xs={24} md={16}>
            <div>
              {advantages.map((item, index) => (
                <div key={index} className="py-3 flex items-center">
                  <CheckCircleOutlined className="text-[#1890ff] text-xl mr-4" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
