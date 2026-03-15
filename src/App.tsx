import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PaginaInexistente from './PaginaInexistente';

const pageBase: React.CSSProperties = {
  height: 'calc(100vh - 60px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '2.5rem',
  fontWeight: 'bold',
  transition: 'background-color 0.5s ease', 
  fontFamily: 'sans-serif'
};

const Home = () => (
  <div style={{ ...pageBase, backgroundColor: '#bee3f7', color: '#215389' }}>
    🏠 Inicio
  </div>
);

const Servicios = () => (
  <div style={{ ...pageBase, backgroundColor: '#c8f9d5', color: '#2f855a' }}>
    🛠️ Servicios
  </div>
);

const Contacto = () => (
  <div style={{ ...pageBase, backgroundColor: '#f6e2bb', color: '#9c4221' }}>
    📞 Contacto
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={linkStyle}>Inicio</Link>
          <Link to="/servicios" style={linkStyle}>Servicios</Link>
          <Link to="/contacto" style={linkStyle}>Contacto</Link>
          <Link to="/error" style={{ ...linkStyle, color: '#feb2b2' }}>Probar 404</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<PaginaInexistente />} />
      </Routes>
    </BrowserRouter>
  );
};

const navStyle: React.CSSProperties = {
  height: '60px',
  backgroundColor: '#2d3748',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
};

const linkStyle: React.CSSProperties = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1.1rem',
  fontWeight: 500
};

export default App;