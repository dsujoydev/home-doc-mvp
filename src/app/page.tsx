import Hero from '@/components/custom/hero';
import HealthPackages from '@/components/custom/home/health-packages';
import HowItWorks from '@/components/custom/home/how-it-works';
import SearchAppointment from '@/components/custom/home/search-appointment';
import ServicesOverview from '@/components/custom/home/services-overview';
import Testimonials from '@/components/custom/home/testimonials';
import WhyChooseUs from '@/components/custom/home/why-choose-us';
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
      <section>
        <SearchAppointment />
      </section>
      <section>
        <ServicesOverview />
      </section>
      <section>
        <WhyChooseUs />
      </section>
      <section>
        <HowItWorks />
      </section>
      <section>
        <Testimonials />
      </section>
      <section>
        <HealthPackages />
      </section>
      {/* <section></section> */}
    </main>
  );
}
