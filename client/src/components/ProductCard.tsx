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
    <div className="glass-card flex flex-col h-full rounded-2xl overflow-hidden">
      {/* Image Showcase */}
      <div className="relative h-[220px] overflow-hidden bg-black/20">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-brand-dark border border-white/8 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
          {category}
        </span>
      </div>

      {/* Info Body */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold mb-1 leading-snug line-clamp-1 hover:text-indigo-400 transition-colors">
          <Link to={`/products/${_id}`}>{title}</Link>
        </h3>
        
        <div className="flex items-center gap-1 mb-4 text-sm text-amber-400">
          ★ <span className="text-xs text-slate-400 font-medium">({rating.toFixed(1)})</span>
        </div>

        <div className="mt-auto flex justify-between items-center">
          <span className="text-xl font-bold text-slate-100">
            ${price.toFixed(2)}
          </span>
          <Link to={`/products/${_id}`} className="btn-primary px-4 py-2 text-xs">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
