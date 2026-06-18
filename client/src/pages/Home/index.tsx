import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../../api/client';
import ProductCard from '../../components/ProductCard';
import type { Product } from '../../types/product';

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await apiClient.get('/products');
        if (data && data.success) {
          setProducts(data.data);
        } else {
          setError('Failed to load products');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || err.message || 'An error occurred while fetching products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        padding: '5rem 0', 
        textAlign: 'center', 
        background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        borderRadius: '24px',
        marginBottom: '4rem',
        border: '1px solid rgba(255, 255, 255, 0.03)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem' }}>
          <span style={{
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            color: 'var(--accent-primary)',
            padding: '0.4rem 1rem',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
            display: 'inline-block'
          }}>
            Next Generation E-Commerce
          </span>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 800, 
            lineHeight: 1.2, 
            marginBottom: '1.5rem',
            letterSpacing: '-1px'
          }}>
            Discover Premium <br/>
            <span className="gradient-text">Future-Ready Tech</span>
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'var(--text-secondary)', 
            marginBottom: '2.5rem',
            lineHeight: 1.6
          }}>
            Welcome to Galaxy. Elevate your everyday setup with our meticulously curated collection of high-performance gear and smart accessories.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/products" className="btn-primary">
              Shop Collection
            </Link>
            <a href="#featured" className="btn-secondary">
              View Featured
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Featured Gear</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Our most popular performance-tested products.</p>
          </div>
          <Link to="/products" style={{ color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            See All Products &rarr;
          </Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Loading featured gear...</div>
          </div>
        ) : error ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
            <h3 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Unable to retrieve products</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <h3>No products found</h3>
            <p>Seed the database or check back later.</p>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '2rem' 
          }}>
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
