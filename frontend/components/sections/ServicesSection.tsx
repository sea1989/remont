'use client';

import { Row, Col, Card, Button } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import Link from 'next/link';
import Image from 'next/image';
import { getAllServices } from '@/lib/data';

export function ServicesSection() {
  const services = getAllServices().slice(0, 3); // Показываем первые 3 услуги на главной

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Наши услуги
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Полный спектр услуг по ремонту и отделке квартир в Москве
        </p>
        <Row gutter={[24, 24]}>
          {services.map((service) => (
            <Col xs={24} md={8} key={service.id}>
              <Card
                hoverable
                cover={
                  <div className="relative h-48 bg-gray-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                }
              >
                <div>
                  <h3 className="text-xl mb-2 font-semibold">{service.title}</h3>
                  <p className="mb-4 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="text-lg font-semibold text-[#1890ff] mb-4">
                    {service.price}
                  </div>
                  <Link href={`/services/${service.slug}`}>
                    <Button type="primary" icon={<ArrowRightOutlined />} block>
                      Подробнее
                    </Button>
                  </Link>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
        <div className="text-center mt-8">
          <Link href="/services">
            <Button size="large" type="default">
              Все услуги
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
