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

export default function ProductStore() {
  const products = [
    {
      name: 'Digital Blood Pressure Monitor',
      price: 2499,
      originalPrice: 2999,
      description: 'Accurate and easy-to-use digital BP monitor for home use',
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop',
      rating: 4.7,
      reviews: 86,
    },
    {
      name: 'Pulse Oximeter',
      price: 1299,
      originalPrice: 1599,
      description: 'Measures blood oxygen saturation levels and pulse rate',
      image:
        'https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=400&auto=format&fit=crop',
      rating: 4.5,
      reviews: 64,
    },
    {
      name: 'Digital Thermometer',
      price: 499,
      originalPrice: 699,
      description: 'Fast and accurate temperature readings in seconds',
      image:
        'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
      rating: 4.8,
      reviews: 112,
    },
    {
      name: 'First Aid Kit',
      price: 899,
      originalPrice: 1099,
      description:
        'Comprehensive emergency kit with essential medical supplies',
      image:
        'https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=400&auto=format&fit=crop',
      rating: 4.6,
      reviews: 53,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Healthcare Products
            </h2>
            <p className="text-xl text-gray-600">
              Essential medical equipment and supplies for home healthcare
            </p>
          </div>
          <Button
            variant="outline"
            className="hidden md:flex border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            View All Products
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.name}
              className="overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="relative h-48 w-full bg-gray-100 flex items-center justify-center p-4">
                <Image
                  src={product.image || '/placeholder.svg'}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="object-contain"
                />
                <Badge className="absolute top-2 right-2 bg-red-500">
                  {Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100,
                  )}
                  % OFF
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">
                  {product.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-2 flex-grow">
                <p className="text-gray-600 text-sm mb-2">
                  {product.description}
                </p>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        role="img"
                        aria-label={`${i < Math.floor(product.rating) ? 'Filled' : 'Empty'} star rating`}
                        key={`star-${product.name}-${i}`}
                        fill="none"
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current fill-none'}`}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                        />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600 text-xs">
                    {product.rating} ({product.reviews})
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-xl font-bold text-gray-900">
                    ৳{product.price}
                  </span>
                  <span className="ml-2 text-gray-500 line-through text-sm">
                    ৳{product.originalPrice}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="mt-auto flex justify-end">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
