import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Row, Col, Collapse, Card } from 'antd';
import Image from 'next/image';
import { getServiceBySlug, getAllServices } from '@/lib/data';
import { ServiceRequestForm } from '@/components/forms/ServiceRequestForm';
import { SchemaOrg } from '@/components/seo/SchemaOrg';
import { CheckCircleOutlined } from '@ant-design/icons';

const { Panel } = Collapse;

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  
  if (!service) {
    return {
      title: 'Услуга не найдена',
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'РемонтПро',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Москва',
        addressCountry: 'RU',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Москва',
    },
    offers: {
      '@type': 'Offer',
      price: service.price,
      priceCurrency: 'RUB',
    },
  };

  const faqSchema = service.faq ? {
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } : null;

  return (
    <>
      {faqSchema && <SchemaOrg type="FAQPage" data={faqSchema} />}
      <SchemaOrg type="Service" data={serviceSchema} />
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={16}>
              <h1 className="text-4xl font-bold mb-6">
                {service.title}
              </h1>
              <div className="relative h-96 bg-gray-100 rounded-lg mb-8">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              <p className="text-lg mb-6 text-gray-700">
                {service.description}
              </p>
              {service.advantages && (
                <div className="mb-8">
                  <h3 className="text-2xl font-semibold mb-4">
                    Преимущества услуги
                  </h3>
                  <div>
                    {service.advantages.map((item, index) => (
                      <div key={index} className="py-2 flex items-center">
                        <CheckCircleOutlined className="text-[#1890ff] mr-3" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {service.faq && service.faq.length > 0 && (
                <div>
                  <h3 className="text-2xl font-semibold mb-4">
                    Часто задаваемые вопросы
                  </h3>
                  <Collapse>
                    {service.faq.map((item, index) => (
                      <Panel header={item.question} key={index}>
                        <p>{item.answer}</p>
                      </Panel>
                    ))}
                  </Collapse>
                </div>
              )}
            </Col>
            <Col xs={24} lg={8}>
              <div className="sticky top-24">
                <Card className="mb-4">
                  <h3 className="text-2xl font-semibold mb-4">
                    Стоимость услуги
                  </h3>
                  <div className="text-3xl font-bold text-[#1890ff] mb-6">
                    {service.price}
                  </div>
                  <p className="text-gray-600 mb-6">
                    Точная стоимость рассчитывается после бесплатного выезда замерщика
                  </p>
                </Card>
                <Card>
                  <h4 className="text-xl font-semibold mb-4">
                    Оставить заявку
                  </h4>
                  <ServiceRequestForm serviceSlug={service.slug} />
                </Card>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
}
