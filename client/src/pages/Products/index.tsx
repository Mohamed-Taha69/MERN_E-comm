import React, { useState, useEffect } from 'react';
import apiClient from '../../api/client';
import ProductCard from '../../components/ProductCard';
import type { Product } from '../../types/product';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  // Dynamically compute unique categories from fetched products
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Discover Products</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Browse through our catalogue of innovative tech products.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
          <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Loading catalogue...</div>
        </div>
      ) : error ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h3 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Unable to retrieve products</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
        </div>
      ) : (
        /* Filter and Search Layout */
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2.5rem', alignItems: 'start' }}>
          
          {/* Sidebar Filters */}
          <aside className="glass-card" style={{ padding: '1.5rem', position: 'sticky', top: '90px' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Search
              </h3>
              <input 
                type="text" 
                placeholder="Search gear..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="form-control"
                style={{ width: '100%', padding: '0.6rem 0.8rem', fontSize: '0.9rem' }}
              />
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Categories
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: selectedCategory === category ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                      color: selectedCategory === category ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: selectedCategory === category ? 600 : 400,
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)',
                      textTransform: 'capitalize'
                    }}
                    onMouseOver={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--text-secondary)';
                      }
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section>
            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-secondary)' }}>
                <h3>No products found</h3>
                <p>Try refining your search terms or category filter.</p>
              </div>
            ) : (
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                gap: '2rem' 
              }}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </section>

        </div>
      )}
    </div>
  );
};

export default Products;
