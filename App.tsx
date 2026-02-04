import React from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import InfoSection from './components/InfoSection';
import ReviewSection from './components/ReviewSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bakery-50 font-sans selection:bg-bakery-200 selection:text-bakery-900">
      <NavBar />
      <Hero />
      <MenuSection />
      <InfoSection />
      <ReviewSection />
      <Footer />
    </div>
  );
}

export default App;