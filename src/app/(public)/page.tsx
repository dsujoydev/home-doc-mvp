import { DisabledFeature } from '@/components/custom/disabled-feature';
import BlogSection from '@/components/custom/home/blog';
import ContactSupport from '@/components/custom/home/contact-support';
import HealthPackages from '@/components/custom/home/health-packages';
import Hero from '@/components/custom/home/hero';
import HowItWorks from '@/components/custom/home/how-it-works';
import ProductStore from '@/components/custom/home/product-store';
import SearchAppointment from '@/components/custom/home/search-appointment';
import { ServicesCard } from '@/components/custom/home/services';
import Testimonials from '@/components/custom/home/testimonials';
import WhyChooseUs from '@/components/custom/home/why-choose-us';

export default function Home() {
  return (
    <main className="font-[family-name:var(--font-geist-sans)]">
      <section id="hero">
        <Hero />
      </section>
      <section id="services">
        <ServicesCard />
      </section>
      <section id="appointments">
        <DisabledFeature message="Coming soon">
          <SearchAppointment />
        </DisabledFeature>
      </section>
      <section id="why-choose-us">
        <WhyChooseUs />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="health-packages">
        <DisabledFeature message="Coming soon">
          <HealthPackages />
        </DisabledFeature>
      </section>
      <section id="blog">
        <BlogSection />
      </section>
      <section id="store">
        <DisabledFeature message="Coming soon">
          <ProductStore />
        </DisabledFeature>
      </section>
      <section id="contact">
        <ContactSupport />
      </section>
    </main>
  );
}
