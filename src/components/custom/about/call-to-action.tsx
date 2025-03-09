import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience Quality Healthcare at Home?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Join our growing community of patients who trust HomeDoc for their
            healthcare needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-700 hover:bg-blue-50 font-medium shadow-md"
            >
              <Link
                href="/find-doctor"
                className="flex items-center justify-center w-full h-full"
              >
                Book a Doctor
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-blue-700 hover:bg-blue-500 hover:border-transparent font-medium shadow-md"
            >
              <Link
                href="/#contact"
                className="flex items-center justify-center w-full h-full"
              >
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
