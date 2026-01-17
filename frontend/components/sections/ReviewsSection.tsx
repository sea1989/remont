'use client';

import { Carousel, Card, Rate } from 'antd';
import { getAllReviews } from '@/lib/data';

export function ReviewsSection() {
  const reviews = getAllReviews().slice(0, 5);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Отзывы наших клиентов
        </h2>
        <Carousel autoplay dots className="px-4">
          {reviews.map((review) => (
            <div key={review.id} className="px-4">
              <Card className="text-center max-w-3xl mx-auto">
                <Rate disabled value={review.rating} className="mb-4" />
                <p className="text-lg italic mb-4">
                  "{review.text}"
                </p>
                <strong className="text-base block">
                  {review.authorName}
                </strong>
              </Card>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
