'use client';

import { Button, Space } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl mb-6 font-bold">
          Ремонт квартир в Москве
          <br />
          <span className="text-[#1890ff]">под ключ</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-600 max-w-3xl mx-auto">
          Профессиональный ремонт квартир с гарантией качества.
          От демонтажа до финальной уборки — полный цикл работ.
        </p>
        <Space size="large" wrap>
          <Link href="/contact">
            <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
              Бесплатная консультация
            </Button>
          </Link>
          <Link href="/services">
            <Button size="large">
              Наши услуги
            </Button>
          </Link>
        </Space>
      </div>
    </section>
  );
}
