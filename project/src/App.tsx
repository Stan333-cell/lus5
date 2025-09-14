import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import FeaturedPackage from './components/FeaturedPackage';
import CTASection from './components/CTASection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Toast from './components/Toast';

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <FeaturedPackage />
      <CTASection />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <Toast />
    </div>
  );
}

export default App;