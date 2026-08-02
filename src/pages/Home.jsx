import React from 'react';
import Hero from '../components/Hero';
import ThriveSection from '../components/ThriveSection';
import LogoMarquee from '../components/LogoMarquee';
import PurposeSection from '../components/PurposeSection';
import StatsCounter from '../components/StatsCounter';
import ConsultingServices from '../components/ConsultingServices';
import ProcessTimeline from '../components/ProcessTimeline';
import FeaturedSection from '../components/FeaturedSection';
import Testimonials from '../components/Testimonials';
import TeamSection from '../components/TeamSection';
import GiftCardSection from '../components/GiftCardSection';
import Newsletter from '../components/Newsletter';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <ThriveSection />
      <LogoMarquee />
      <PurposeSection />
      <StatsCounter />
      <ConsultingServices />
      <ProcessTimeline />
      <FeaturedSection />
      <Testimonials />
      <TeamSection />
      <GiftCardSection />
      <Newsletter />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;
