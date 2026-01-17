import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AdvantagesSection } from '@/components/sections/AdvantagesSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ContactForm } from '@/components/forms/ContactForm';
import { SchemaOrg } from '@/components/seo/SchemaOrg';

export const metadata: Metadata = {
  title: 'Ремонт квартир в Москве под ключ - РемонтПро | От 3500 руб/м²',
  description: 'Профессиональный ремонт квартир в Москве под ключ. Косметический и капитальный ремонт, дизайн интерьера. Гарантия качества. Цены от 3500 руб/м². Бесплатный выезд замерщика.',
  keywords: 'ремонт квартир москва, ремонт под ключ москва, косметический ремонт москва, дизайн интерьера москва, цены ремонт квартир москва',
};

const localBusinessSchema = {
  name: 'РемонтПро',
  description: 'Профессиональный ремонт квартир в Москве под ключ',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Москва',
    addressCountry: 'RU',
  },
  telephone: '+7 (495) 123-45-67',
  email: 'info@remontpro.ru',
  url: 'https://remontpro.ru',
  priceRange: '3500-18000 руб/м²',
  areaServed: {
    '@type': 'City',
    name: 'Москва',
  },
};

export default function Home() {
  return (
    <>
      <SchemaOrg type="LocalBusiness" data={localBusinessSchema} />
      <HeroSection />
      <ServicesSection />
      <AdvantagesSection />
      <ReviewsSection />
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Оставить заявку
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
