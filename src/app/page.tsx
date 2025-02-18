import Hero from '@/components/custom/hero';
import { ServicesCard } from '@/components/custom/services';

export default function Home() {
  return (
    <main className="font-[family-name:var(--font-geist-sans)]">
      <section>
        <Hero />
      </section>
      <section className="container mx-auto py-12">
        <h1 className="text-3xl font-bold text-center mb-8">Our Services</h1>
        <ServicesCard />
      </section>
    </main>
  );
}
