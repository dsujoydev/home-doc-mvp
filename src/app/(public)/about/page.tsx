import AboutHero from '@/components/custom/about/about-hero';
import Achievements from '@/components/custom/about/achievements';
import CallToAction from '@/components/custom/about/call-to-action';
import OurMission from '@/components/custom/about/our-mission';
import OurStory from '@/components/custom/about/our-story';
import OurTeam from '@/components/custom/about/our-team';
import OurValues from '@/components/custom/about/our-values';
import Testimonials from '@/components/custom/home/testimonials';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Your trusted healthcare service at your doorstep',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <OurMission />
      <OurStory />
      <OurValues />
      <OurTeam />
      <Achievements />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
