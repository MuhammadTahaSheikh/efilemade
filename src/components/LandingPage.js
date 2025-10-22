import React from 'react';
import { Box } from '@mui/material';
import {
  HeroSection,
  MainContentSection,
  SecondCTASection,
  VideoTutorialsSection,
  FeaturesSection,
  TestimonialsSection,
  NewsletterSection,
  Footer,
  Header
} from './landing';
import { Contact } from './index';

const LandingPage = ({ onEnterApp }) => {
  return (
    <Box className="landing-page">
      <Header />
      <HeroSection onEnterApp={onEnterApp} />
      <MainContentSection />
      <SecondCTASection onEnterApp={onEnterApp} />
      <VideoTutorialsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <NewsletterSection />
      {/* <Contact /> */}
      <Footer />
    </Box>
  );
};

export default LandingPage;
