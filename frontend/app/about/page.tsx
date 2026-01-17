import { Metadata } from 'next';
import { Row, Col } from 'antd';

export const metadata: Metadata = {
  title: 'О нас - РемонтПро | Профессиональный ремонт квартир в Москве',
  description: 'РемонтПро - компания по ремонту квартир в Москве с опытом работы более 10 лет. Качественные работы, гарантия результата, современные материалы.',
};

export default function AboutPage() {
  const stats = [
    { label: 'Лет на рынке', value: '10+' },
    { label: 'Выполненных проектов', value: '500+' },
    { label: 'Довольных клиентов', value: '450+' },
    { label: 'Специалистов', value: '30+' },
  ];

  const values = [
    'Качество превыше всего',
    'Прозрачность и честность',
    'Соблюдение сроков',
    'Индивидуальный подход',
    'Гарантия на все работы',
    'Современные технологии и материалы',
  ];

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">
          О компании РемонтПро
        </h1>
        <Row gutter={[32, 32]} className="mb-16">
          <Col xs={24} md={12}>
            <h3 className="text-2xl font-semibold mb-4">
              Наша история
            </h3>
            <p className="text-lg text-gray-700 mb-4">
              РемонтПро - это команда профессионалов с более чем 10-летним опытом работы в сфере ремонта и отделки квартир в Москве.
              Мы начали свою деятельность с небольшой бригады мастеров и за годы работы выросли в надежную компанию,
              которой доверяют сотни клиентов.
            </p>
            <p className="text-lg text-gray-700">
              Наш подход основан на принципах качества, прозрачности и индивидуального подхода к каждому проекту.
              Мы понимаем, что ремонт квартиры - это важное событие в жизни наших клиентов, и делаем все возможное,
              чтобы результат превзошел ожидания.
            </p>
          </Col>
          <Col xs={24} md={12}>
            <h3 className="text-2xl font-semibold mb-4">
              Наши достижения
            </h3>
            <Row gutter={[16, 16]}>
              {stats.map((stat, index) => (
                <Col xs={12} key={index}>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-[#1890ff] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Наши ценности
          </h3>
          <div className="max-w-2xl mx-auto">
            {values.map((item, index) => (
              <div key={index} className="py-3 flex items-center">
                <span className="text-[#1890ff] text-xl mr-4">✓</span>
                <span className="text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">
            Почему выбирают нас
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            Мы работаем только с проверенными поставщиками материалов и используем современные технологии строительства.
            Наши мастера регулярно проходят обучение и повышают квалификацию.
          </p>
          <p className="text-lg text-gray-700">
            Мы гарантируем качество выполненных работ и предоставляем официальную гарантию на все виды работ.
            Наша цель - создавать красивые и функциональные интерьеры, которые будут радовать наших клиентов долгие годы.
          </p>
        </div>
      </div>
    </div>
  );
}
