import React from 'react';
import MainLayout from './layouts/MainLayout';
import Hero from './components/Hero';
import InvestmentBreakdown from './components/InvestmentBreakdown';
import ServicesPricing from './components/ServicesPricing';
import TourismPartnership from './components/TourismPartnership';
import FutureVision from './components/FutureVision';


const App: React.FC = () => {
  return (
    <MainLayout>
      <Hero />

      <InvestmentBreakdown />
      <ServicesPricing />

      <TourismPartnership />
      <FutureVision />

    </MainLayout>
  );
};

export default App;
