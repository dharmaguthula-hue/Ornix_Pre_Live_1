import React from 'react';
import Hero from '../components/Hero';
import AboutOrnix from '../components/AboutOrnix';
import DiagonalWorlds from '../components/DiagonalWorlds';
import LimitedMasterpieces from '../components/LimitedMasterpieces';
import ScrollRail from '../components/ScrollRail';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <>
      <ScrollRail />
      <main className="xl:pl-20">
        <div id="top">
          <Hero />
        </div>
        <AboutOrnix />
        <LimitedMasterpieces />
        <DiagonalWorlds />
        <Footer />
      </main>
    </>
  );
};

export default HomePage;
