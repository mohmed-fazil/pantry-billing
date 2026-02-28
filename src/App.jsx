import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PantryConfig from './pages/PantryConfig';
import MakeBill from './pages/MakeBill';
import SummaryReports from './pages/SummaryReports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/make-bill" replace />} />
          <Route path="make-bill" element={<MakeBill />} />
          <Route path="pantry-config" element={<PantryConfig />} />
          <Route path="summary-reports" element={<SummaryReports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
