import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const MainLayout: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Sticky Header */}
      <header>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem' }}>
            <span style={{ 
              background: 'var(--accent-gradient)', 
              borderRadius: '8px', 
              width: '36px', 
              height: '36px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: '#fff',
              fontSize: '1.2rem',
              fontWeight: 900
            }}>
              G
            </span>
            <span className="gradient-text">GALAXY</span>
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <Link to="/" style={{ fontWeight: 500 }} className="nav-link">Home</Link>
            <Link to="/products" style={{ fontWeight: 500 }} className="nav-link">Products</Link>
            <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 500 }} className="nav-link">
              Cart
              <span style={{
                background: 'var(--accent-gradient)',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                color: '#fff',
                fontWeight: 700
              }}>
                2
              </span>
            </Link>
            <Link to="/login" className="btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem 0' }}>
        <div className="container">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <div style={{ marginBottom: '1.5rem', fontWeight: 700, fontSize: '1.2rem' }} className="gradient-text">
            GALAXY E-COMMERCE
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} Galaxy. All rights reserved. Created with MERN Stack + TypeScript.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
