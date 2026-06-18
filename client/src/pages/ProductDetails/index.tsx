import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiClient from '../../api/client';
import type { Product } from '../../types/product';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!id) return;
      try {
        const { data } = await apiClient.get(`/products/${id}`);
        if (data && data.success) {
          setProduct(data.data);
        } else {
          setError('Failed to load product details');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || err.message || 'An error occurred while fetching details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0' }}>
        <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2 style={{ color: '#ef4444' }}>Product Not Found</h2>
        <p style={{ margin: '1rem 0', color: 'var(--text-secondary)' }}>
          {error || 'The product you are looking for does not exist or has been removed.'}
        </p>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    );
  }

  // Create specs dynamically from the product object properties
  const specs = [
    `Brand: ${product.brand}`,
    `Category: ${product.category}`,
    `Status: ${product.stock > 0 ? 'In Stock' : 'Out of stock'}`,
    `Stock Level: ${product.stock} items left`,
  ];

  const primaryImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60';

  return (
    <div>
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
        &larr; Back to collection
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        
        {/* Product Image Showcase */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <img 
            src={primaryImage} 
            alt={product.title} 
            style={{ width: '100%', borderRadius: '12px', objectFit: 'cover', maxHeight: '500px' }} 
          />
        </div>

        {/* Product Details Section */}
        <div>
          <span style={{ color: 'var(--accent-primary)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: '0.5rem 0 1rem 0', lineHeight: 1.2 }}>{product.title}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              ${product.price.toFixed(2)}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24', fontSize: '1rem' }}>
              ★ <span style={{ color: 'var(--text-secondary)' }}>{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem', marginBottom: '2rem' }}>
            {product.description}
          </p>

          {/* Specs List */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h4 style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Specifications</h4>
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem', textTransform: 'capitalize' }}>
              {specs.map((spec, i) => (
                <li key={i}>{spec}</li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <button 
                onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{ padding: '0.8rem 1.2rem', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }}
              >
                -
              </button>
              <span style={{ padding: '0.8rem 1.5rem', fontWeight: 600, display: 'inline-block', minWidth: '50px', textAlign: 'center' }}>
                {qty}
              </span>
              <button 
                onClick={() => setQty(q => q + 1)}
                style={{ padding: '0.8rem 1.2rem', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }}
              >
                +
              </button>
            </div>

            <button 
              onClick={handleAddToCart}
              className="btn-primary" 
              style={{ flex: 1, padding: '0.9rem' }}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
