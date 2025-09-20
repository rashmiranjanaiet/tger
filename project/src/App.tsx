import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JobSeekersSection from './components/JobSeekersSection';
import CompaniesSection from './components/CompaniesSection';
import AboutUsSection from './components/AboutUsSection';
import GetInvolvedSection from './components/GetInvolvedSection';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import RegistrationFlow from './components/RegistrationFlow';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [showLogin, setShowLogin] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'job-seekers':
        return <JobSeekersSection onGetStarted={() => setShowRegistration(true)} />;
      case 'companies':
        return <CompaniesSection onGetStarted={() => setShowRegistration(true)} />;
      case 'about-us':
        return <AboutUsSection />;
      case 'get-involved':
        return <GetInvolvedSection onGetStarted={() => setShowRegistration(true)} />;
      default:
        return <Hero onGetStarted={() => setShowRegistration(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      <Navbar 
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        onLogin={() => setShowLogin(true)}
      />
      
      {renderCurrentSection()}
      
      <Footer />

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}

      {showRegistration && (
        <RegistrationFlow onClose={() => setShowRegistration(false)} />
      )}
    </div>
  );
}

export default App;