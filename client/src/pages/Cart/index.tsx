import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface CartItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  quantity: number;
}

const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'AeroSound Max Headphones',
    price: 299,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
    quantity: 1
  },
  {
    id: '3',
    name: 'Lumina RGB Mechanical Keyboard',
    price: 189,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
    quantity: 1
  }
];

const Cart: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>(mockCartItems);

  const updateQty = (id: string, delta: number) => {
    setItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, nextQty) };
          }
          return item;
        })
    );
  };

  const removeItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 300 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-tight">Your Cart</h1>
        <p className="text-slate-400">Review your items and complete your purchase.</p>
      </div>

      {items.length === 0 ? (
        <div className="glass-card p-16 text-center rounded-2xl max-w-lg mx-auto">
          <h2 className="text-xl font-bold mb-3">Your cart is empty</h2>
          <p className="text-slate-400 mb-8">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/products" className="btn-primary px-6 py-3">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
          
          {/* Cart Items List */}
          <div className="flex flex-col gap-6">
            {items.map((item) => (
              <div key={item.id} className="glass-card flex flex-col sm:flex-row gap-6 p-6 items-center rounded-2xl">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-24 object-cover rounded-xl shadow-md"
                />
                <div className="flex-grow text-center sm:text-left">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold mb-3 hover:text-indigo-400 transition-colors">
                    <Link to={`/products/${item.id}`}>{item.name}</Link>
                  </h3>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 text-xs font-bold hover:text-red-300 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
                
                <div className="flex items-center border border-white/8 rounded-lg overflow-hidden bg-white/[0.01]">
                  <button 
                    onClick={() => updateQty(item.id, -1)}
                    className="px-3 py-1.5 bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3.5 py-1.5 font-bold min-w-[36px] text-center text-sm">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => updateQty(item.id, 1)}
                    className="px-3 py-1.5 bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
                
                <div className="text-right min-w-[100px]">
                  <span className="text-xl font-extrabold text-slate-100">
                    ${item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <aside className="glass-card p-8 rounded-2xl w-full">
            <h3 className="text-xl font-extrabold mb-6 pb-3 border-b border-white/8">
              Order Summary
            </h3>
            
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span className="text-slate-100 font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Estimated Shipping</span>
                <span className="text-slate-100 font-semibold">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Estimated Tax (8%)</span>
                <span className="text-slate-100 font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="h-px bg-white/8 my-2"></div>
              <div className="flex justify-between text-lg font-black">
                <span>Total</span>
                <span className="gradient-text">${total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => alert('Proceeding to checkout with total $' + total.toFixed(2))}
              className="btn-primary w-full py-3.5 text-sm"
            >
              Proceed to Checkout
            </button>
          </aside>

        </div>
      )}
    </div>
  );
};

export default Cart;
