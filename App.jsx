import React from 'react';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Services from './Services.jsx';
import ProcessSteps from './ProcessSteps.jsx';
import RegistrationForm from './RegistrationForm.jsx';
import Footer from './Footer.jsx';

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
