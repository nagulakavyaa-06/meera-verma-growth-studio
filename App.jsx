import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import ProcessSteps from './components/ProcessSteps.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <Services />
        <ProcessSteps />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}