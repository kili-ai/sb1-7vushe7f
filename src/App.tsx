import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import USPs from './components/USPs';
import Services from './components/Services';
import Process from './components/Process';
import UseCases from './components/UseCases';
import Contact from './components/Contact';
import MouseGlow from './components/MouseGlow';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-jet-dark">
            <AnimatedBackground />
            <MouseGlow />
            <Navbar />
            <Hero />
            <USPs />
            <Services />
            <Process />
            <UseCases />
            <Contact />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;