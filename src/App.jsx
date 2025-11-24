import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react'
import './index.css'

import BemVindo from './components/pages/BemVIndo';
import Login from './components/pages/Login';
import Cadastro from './components/pages/Cadastro';
import Menu from './components/pages/Menu';
import MarcarConsulta from './components/pages/MarcarConsulta';
import MinhasConsultas from './components/pages/MinhasConsultas';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BemVindo />} /> {/* Página inicial */}
        <Route path="/login" element={<Login />} /> {/* Página de login */}
        <Route path="/cadastro" element={<Cadastro />} /> {/* Página de cadastro */}
        <Route path="/menu" element={<Menu />} /> {/* Página do menu */}
        <Route path="/marcar-consulta" element={<MarcarConsulta />} /> {/* Página de marcar consulta */}
        <Route path="/minhas-consultas" element={<MinhasConsultas />} /> {/* Nova rota */}
      </Routes>
    </Router>
  );
}

export default App;
