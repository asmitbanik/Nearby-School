import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { SearchPage } from './pages/SearchPage';
import { SchoolDetailsPage } from './pages/SchoolDetailsPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { AdditionalFeaturesPage } from './pages/AdditionalFeaturesPage';
import { Header } from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#121212]">
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/school/:id" element={<SchoolDetailsPage />} />
          <Route path="/compare" element={<ComparisonPage />} />
          <Route path="/features" element={<AdditionalFeaturesPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App