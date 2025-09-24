import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage';
import PlanetPage from './components/PlanetPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/planet/:id" element={<PlanetPage />} />
      </Routes>
    </Router>
  );
}

export default App;