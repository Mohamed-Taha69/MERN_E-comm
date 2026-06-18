import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { _id, title, price, category, images, rating } = product;
  const imageUrl = images && images.length > 0 ? images[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60';

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ 
        position: 'relative', 
        height: '220px', 
        overflow: 'hidden',
        background: 'rgba(0,0,0,0.2)',
        borderTopLeftRadius: 'var(--radius-md)',
        borderTopRightRadius: 'var(--radius-md)'
      }}>
        <img 
          src={imageUrl} 
          alt={title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-smooth)' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <span style={{ 
          position: 'absolute', 
          top: '0.75rem', 
          left: '0.75rem', 
          background: 'var(--bg-primary)', 
          border: '1px solid var(--border-color)', 
          padding: '0.25rem 0.6rem', 
          borderRadius: '100px', 
          fontSize: '0.7rem', 
          fontWeight: 600,
          textTransform: 'capitalize'
        }}>
          {category}
        </span>
      </div>
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.3 }}>
          <Link to={`/products/${_id}`}>{title}</Link>
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1.25rem', fontSize: '0.8rem', color: '#fbbf24' }}>
          ★ <span style={{ color: 'var(--text-secondary)' }}>{rating.toFixed(1)}</span>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            ${price.toFixed(2)}
          </span>
          <Link to={`/products/${_id}`} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
