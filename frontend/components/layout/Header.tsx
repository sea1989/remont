'use client';

import { Layout, Menu } from 'antd';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const { Header: AntHeader } = Layout;

const menuItems = [
  { key: '/', label: <Link href="/">Главная</Link> },
  { key: '/services', label: <Link href="/services">Услуги</Link> },
  { key: '/blog', label: <Link href="/blog">Блог</Link> },
  { key: '/reviews', label: <Link href="/reviews">Отзывы</Link> },
  { key: '/about', label: <Link href="/about">О нас</Link> },
  { key: '/contact', label: <Link href="/contact">Контакты</Link> },
];

export function Header() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <AntHeader className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-[#1890ff]">
              РемонтПро
            </Link>
            <Menu
              mode="horizontal"
              selectedKeys={['/']}
              items={menuItems}
              className="border-b-0 min-w-0 flex-1 justify-end"
            />
          </div>
        </div>
      </AntHeader>
    );
  }

  return (
    <AntHeader className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-[#1890ff]">
            РемонтПро
          </Link>
          <Menu
            mode="horizontal"
            selectedKeys={[pathname || '/']}
            items={menuItems}
            className="border-b-0 min-w-0 flex-1 justify-end"
          />
        </div>
      </div>
    </AntHeader>
  );
}
