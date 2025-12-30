import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import CoreServices from './components/CoreServices';
import WhyUs from './components/WhyUs';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import FloatingAction from './components/FloatingAction';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-brand-green selection:text-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <CoreServices />
        <WhyUs />
        <SocialProof />
      </main>
      <Footer />
      <FloatingAction />
    </div>
  );
};

export default App;