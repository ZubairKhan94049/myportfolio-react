import React from 'react';
import './App.css';
import CodeBackground from './Components/background/CodeBackground';
import Header from './Components/header/Header';
import Home from './Components/home/Home';
import Skills from './Components/skills/Skills';
import Services from './Components/services/Services';
import Qualification from './Components/qualification/Qualification';
import Testimonials from './Components/testimonials/Testimonials';
import Footer from './Components/footer/Footer';
import Scrollup from './Components/scrollup/Scrollup';
import SectionReveal from './Components/SectionReveal';

const App = () => {
  return (
    <>
      <CodeBackground />
      <SectionReveal />
      <Header />
      <main className='main'>
        <Home />
        <Skills />
        <Services />
        <Qualification />
        <Testimonials />
      </main>

        <Footer />
        <Scrollup/>

    </>
  );
}

export default App;
