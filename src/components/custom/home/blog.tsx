import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

export default function BlogSection() {
  const articles = [
    {
      title: 'When to Call a Doctor for a Home Visit?',
      excerpt:
        'Learn about the symptoms and situations when you should consider booking a doctor for a home visit instead of going to a hospital.',
      category: 'Health Tips',
      date: 'June 15, 2023',
      image:
        'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'How to Manage Blood Pressure at Home?',
      excerpt:
        'Simple lifestyle changes and monitoring techniques to keep your blood pressure under control from the comfort of your home.',
      category: 'Chronic Care',
      date: 'May 28, 2023',
      image:
        'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Essential Medical Equipment for Every Home',
      excerpt:
        'A guide to the basic medical devices and equipment that every household should have for emergencies and regular health monitoring.',
      category: 'Healthcare Products',
      date: 'April 10, 2023',
      image:
        'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Healthcare Blog & Advice
            </h2>
            <p className="text-xl text-gray-600">
              Expert medical advice and health tips from our professionals
            </p>
          </div>
          <Button
            variant="outline"
            className="hidden md:flex border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            View All Articles
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Card
              key={article.title}
              className="overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center mb-2">
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                  >
                    {article.category}
                  </Badge>
                  <span className="text-sm text-gray-500">{article.date}</span>
                </div>
                <CardTitle className="text-xl font-bold hover:text-blue-600 transition-colors">
                  <Link href="#">{article.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-2">
                <p className="text-gray-600">{article.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Link
                  href="#"
                  className="text-blue-600 font-medium hover:text-blue-800"
                >
                  Read More →
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
