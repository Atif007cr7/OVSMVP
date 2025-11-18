
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import VisaDetailPage from './pages/VisaDetailPage';
import ApplicationPage from './pages/ApplicationPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-brand-dark min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/visa/:country" element={<VisaDetailPage />} />
            <Route path="/apply/:country" element={<ApplicationPage />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </HashRouter>
  );
};

export default App;