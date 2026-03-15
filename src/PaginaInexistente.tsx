import React from 'react';
import { Link } from 'react-router-dom';

const PaginaInexistente: React.FC = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.errorCode}>404</h1>
        <h2 style={styles.title}>Página no encontrada</h2>
        <p style={styles.description}>Lo sentimos, la ruta que buscas no existe o fue movida.</p>
        <Link to="/" style={styles.button}>Volver al Inicio</Link>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: '100vh', 
    backgroundColor: '#facfe9', 
    margin: 0,
    fontFamily: 'sans-serif'
  },
  card: { 
    backgroundColor: 'white', 
    padding: '50px', 
    borderRadius: '20px', 
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)', 
    textAlign: 'center',
    maxWidth: '400px'
  },
  errorCode: { fontSize: '100px', margin: 0, color: '#e53e3e', fontWeight: 'bold' },
  title: { fontSize: '24px', color: '#2d3748', marginBottom: '10px' },
  description: { color: '#718096', marginBottom: '30px', lineHeight: '1.5' },
  button: { 
    textDecoration: 'none', 
    backgroundColor: '#3182ce', 
    color: 'white', 
    padding: '12px 25px', 
    borderRadius: '10px', 
    fontWeight: 'bold',
    display: 'inline-block'
  }
};

export default PaginaInexistente;