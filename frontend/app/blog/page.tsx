import { Metadata } from 'next';
import { Row, Col, Card, Button } from 'antd';
import Link from 'next/link';
import { getAllBlogPosts } from '@/lib/data';
import { ArrowRightOutlined } from '@ant-design/icons';

export const metadata: Metadata = {
  title: 'Блог о ремонте квартир - Полезные статьи и советы | РемонтПро',
  description: 'Полезные статьи и советы о ремонте квартир в Москве. Как выбрать стиль интерьера, этапы ремонта, актуальные цены, частые ошибки при ремонте.',
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Блог о ремонте
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Полезные статьи и советы от профессионалов по ремонту квартир в Москве
        </p>
        <Row gutter={[24, 24]}>
          {posts.map((post) => (
            <Col xs={24} md={12} lg={8} key={post.id}>
              <Card
                hoverable
                className="h-full flex flex-col"
              >
                <div className="flex-1 flex flex-col">
                  <h3 className="text-xl mb-2 font-semibold">{post.title}</h3>
                  <p className="mb-4 text-gray-600 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="text-sm text-gray-400 mb-4">
                    {new Date(post.publishedAt).toLocaleDateString('ru-RU', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button type="primary" icon={<ArrowRightOutlined />} block>
                      Читать статью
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
