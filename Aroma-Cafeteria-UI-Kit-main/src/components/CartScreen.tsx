import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BottomNav } from './BottomNav';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartScreenProps {
  onNavigate: (screen: Screen) => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
}

export function CartScreen({ onNavigate, cartItems, onUpdateQuantity }: CartScreenProps) {
  const [tipPercentage, setTipPercentage] = useState(10);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tipAmount = subtotal * (tipPercentage / 100);
  const total = subtotal + tipAmount;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Clean Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-gray-900">aroma</h1>
          <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shadow-sm border-2 border-gray-300 active:bg-gray-300 transition-colors">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: '#374151' }}>
              <circle cx="10" cy="6" r="3" fill="currentColor"/>
              <path d="M4 18c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
        <h2 className="text-lg text-gray-900">Your cart</h2>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛒</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-sm text-gray-500 mb-6">Add items from the menu</p>
              <button
                onClick={() => onNavigate('menu')}
                className="px-6 py-3 bg-teal-500 font-bold rounded-xl active:bg-teal-600 transition-colors shadow-lg border-2 border-teal-600"
                style={{ minHeight: '48px', color: '#FFFFFF' }}
              >
                <span className="text-white drop-shadow-sm">Browse Menu</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map(item => (
              <div
                key={item.id}
                className="flex items-start gap-4"
              >
                {/* Food Item Image */}
                <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex-shrink-0 flex items-center justify-center">
                  <span className="text-3xl">🍽️</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">1 × item</p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-12 h-12 rounded-xl bg-gray-300 flex items-center justify-center active:bg-gray-400 transition-colors shadow-lg border-3 border-gray-500"
                      style={{ minWidth: '48px', minHeight: '48px', borderWidth: '3px' }}
                      title="Decrease quantity"
                    >
                      <span 
                        style={{ 
                          color: '#111827', 
                          fontSize: '36px', 
                          fontWeight: '900',
                          lineHeight: '1',
                          fontFamily: 'system-ui, -apple-system, sans-serif',
                          display: 'block',
                          textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                        }}
                      >
                        -
                      </span>
                    </button>
                    <span className="text-xl font-bold text-gray-900 w-12 text-center bg-gray-50 px-2 py-1 rounded-lg border-2 border-gray-200">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-12 h-12 rounded-xl bg-teal-500 flex items-center justify-center active:bg-teal-600 transition-colors shadow-xl border-3 border-teal-600"
                      style={{ minWidth: '48px', minHeight: '48px', borderWidth: '3px' }}
                      title="Increase quantity"
                    >
                      <span 
                        style={{ 
                          color: '#111827', 
                          fontSize: '36px', 
                          fontWeight: '900',
                          lineHeight: '1',
                          fontFamily: 'system-ui, -apple-system, sans-serif',
                          display: 'block',
                          textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                        }}
                      >
                        +
                      </span>
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-base font-semibold text-gray-900">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        <button
            onClick={() => onNavigate('payment')}
            className="w-full bg-teal-500 rounded-xl active:bg-teal-600 transition-all shadow-2xl hover:shadow-teal-500/50"
            style={{ 
              minHeight: '64px',
              paddingTop: '20px',
              paddingBottom: '20px',
              borderWidth: '3px',
              borderColor: '#0D9488',
              borderStyle: 'solid',
              backgroundColor: '#14B8A6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 10,
              marginTop: '330px'
            }}
          >
            <span 
              style={{ 
                color: '#FFFFFF', 
                fontSize: '20px', 
                fontWeight: '900',
                textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                letterSpacing: '0.5px'
              }}
            >
              Proceed to Checkout
            </span>
          </button>
      </div>

      {/* Summary - Fixed Position */}
      {cartItems.length > 0 && (
        <div style={{ marginBottom: '100px' }} className="px-6 pb-32 border-t border-gray-200 pt-6 bg-white">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900 font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-gray-900 font-semibold">Free 2-day</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sales tax ({tipPercentage}%)</span>
              <span className="text-gray-900 font-semibold">₹{tipAmount.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t-2 border-gray-200 flex justify-between">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">₹{total.toFixed(2)}</span>
            </div>
          </div>

          
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav currentScreen="cart" onNavigate={onNavigate} />
    </div>
  );
}
