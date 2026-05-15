import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import './App.css';
import ValuationPage from "./pages/valuation.js";
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ValuationPage />} />
      </Routes>
    </Router>
  );
}

export default App;
