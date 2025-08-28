import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ActualitesPage from './pages/ActualitesPage';
import EquipesPage from './pages/EquipesPage';
import ChampionnatsPage from './pages/ChampionnatsPage';
import TransfertsPage from './pages/TransfertsPage';
import AnalysesPage from './pages/AnalysesPage';
import ContactPage from './pages/ContactPage';
import ArticleDetailPage from './pages/ArticleDetailPage';

function App() {
  return (
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/actualites" element={<ActualitesPage />} />
            <Route path="/equipes" element={<EquipesPage />} />
            <Route path="/championnats" element={<ChampionnatsPage />} />
            <Route path="/transferts" element={<TransfertsPage />} />
            <Route path="/analyses" element={<AnalysesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/article/:id" element={<ArticleDetailPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
