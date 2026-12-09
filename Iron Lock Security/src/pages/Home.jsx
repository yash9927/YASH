import React from 'react';
import Hero from '../components/sections/Hero';
import TrustStrip from '../components/sections/TrustStrip';
import AboutUs from '../components/sections/AboutUs';
import SecurityServices from '../components/sections/SecurityServices';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import StatsBar from '../components/sections/StatsBar';
import ManpowerServices from '../components/sections/ManpowerServices';
import BusinessCTA from '../components/sections/BusinessCTA';
import Testimonials from '../components/sections/Testimonials';
import FinalCTA from '../components/sections/FinalCTA';

const Home = () => {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutUs />
      <SecurityServices />
      <WhyChooseUs />
      <StatsBar />
      <ManpowerServices />
      <BusinessCTA />
      <Testimonials />
      <FinalCTA />
    </>
  );
};

export default Home;