import servicesData from '@/data/services.json';
import reviewsData from '@/data/reviews.json';
import blogData from '@/data/blog.json';

export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  faq?: Array<{ question: string; answer: string }>;
  advantages?: string[];
}

export interface Review {
  id: number;
  authorName: string;
  rating: number;
  text: string;
  serviceSlug?: string;
  date?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
}

export function getAllServices(): Service[] {
  return servicesData as Service[];
}

export function getServiceBySlug(slug: string): Service | undefined {
  return (servicesData as Service[]).find((service) => service.slug === slug);
}

export function getAllReviews(): Review[] {
  return reviewsData as Review[];
}

export function getReviewsByServiceSlug(serviceSlug: string): Review[] {
  return (reviewsData as Review[]).filter(
    (review) => review.serviceSlug === serviceSlug
  );
}

export function getAllBlogPosts(): BlogPost[] {
  return (blogData as BlogPost[]).sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return (blogData as BlogPost[]).find((post) => post.slug === slug);
}
