import { Metadata } from 'next';
import { Card, Rate, Row, Col } from 'antd';
import { getAllReviews } from '@/lib/data';
import { SchemaOrg } from '@/components/seo/SchemaOrg';

export const metadata: Metadata = {
  title: 'Отзывы о ремонте квартир в Москве - Реальные отзывы клиентов | РемонтПро',
  description: 'Реальные отзывы клиентов о ремонте квартир в Москве. Оценка качества работ, сроков выполнения и стоимости услуг. Рейтинг 5 звезд.',
};

export default function ReviewsPage() {
  const reviews = getAllReviews();
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  const reviewSchema = {
    itemReviewed: {
      '@type': 'LocalBusiness',
      name: 'РемонтПро',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: averageRating.toFixed(1),
      reviewCount: reviews.length,
    },
    review: reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.authorName,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
      },
      reviewBody: review.text,
      datePublished: review.date || new Date().toISOString(),
    })),
  };

  return (
    <>
      <SchemaOrg type="Review" data={reviewSchema} />
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-4">
            Отзывы наших клиентов
          </h1>
          <div className="text-center mb-12">
            <Rate disabled value={averageRating} className="text-2xl mb-2" />
            <span className="text-xl ml-4">
              {averageRating.toFixed(1)} ({reviews.length} отзывов)
            </span>
          </div>
          <Row gutter={[24, 24]}>
            {reviews.map((review) => (
              <Col xs={24} md={12} lg={8} key={review.id}>
                <Card>
                  <div className="mb-4">
                    <Rate disabled value={review.rating} />
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "{review.text}"
                  </p>
                  <strong className="block mb-1">
                    {review.authorName}
                  </strong>
                  {review.date && (
                    <span className="text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString('ru-RU', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  )}
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </>
  );
}
