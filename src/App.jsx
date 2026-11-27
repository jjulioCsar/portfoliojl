import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import './App.css';

/**
 * 27/11/2026: saíram a página /precos (o portfólio mostra o desenvolvedor, não pacotes de serviço) e o cursor
 * personalizado (escondia o cursor do sistema e redesenhava a cada movimento do mouse). O ruído de fundo fica só no
 * index.css. Endereço desconhecido volta para o início em vez de abrir uma tela preta.
 */
function App() {
  return (
    <Router>
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
