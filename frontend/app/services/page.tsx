import { Metadata } from 'next';
import { Row, Col, Card, Button } from 'antd';
import Link from 'next/link';
import Image from 'next/image';
import { getAllServices } from '@/lib/data';
import { ArrowRightOutlined } from '@ant-design/icons';

export const metadata: Metadata = {
  title: 'Услуги по ремонту квартир в Москве - Каталог услуг | РемонтПро',
  description: 'Полный каталог услуг по ремонту квартир в Москве. Ремонт под ключ, косметический ремонт, дизайн интерьера, электромонтаж, сантехнические работы. Актуальные цены.',
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Наши услуги
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Полный спектр услуг по ремонту и отделке квартир в Москве.
          Выберите подходящую услугу или закажите ремонт под ключ.
        </p>
        <Row gutter={[24, 24]}>
          {services.map((service) => (
            <Col xs={24} md={12} lg={8} key={service.id}>
              <Card
                hoverable
                cover={
                  <div className="relative h-56 bg-gray-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                }
              >
                <div>
                  <h3 className="text-xl mb-2 font-semibold">{service.title}</h3>
                  <p className="mb-4 text-gray-600 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="text-xl font-semibold text-[#1890ff] mb-4">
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
      </div>
    </div>
  );
}
