import React from 'react';
import { Coffee, Cookie, Package, Leaf } from 'lucide-react';
import { BottomNav } from './BottomNav';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const categories = [
    { id: 'beverages', label: 'Beverages', icon: Coffee },
    { id: 'snacks', label: 'Snacks', icon: Cookie },
    { id: 'combos', label: 'Combos', icon: Package },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Clean Header */}
      <div className="pt-12 pb-6 px-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">aroma</h1>
          <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shadow-sm border-2 border-gray-300 active:bg-gray-300 transition-colors">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: '#374151' }}>
              <circle cx="10" cy="6" r="3" fill="currentColor"/>
              <path d="M4 18c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
        
        <h2 className="text-xl text-gray-900 mb-2">Good Morning</h2>
        <p className="text-gray-500">What would you like today?</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {/* Featured Categories */}
        <div className="mb-8">
          <div className="grid grid-cols-2 gap-4">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => onNavigate('menu')}
                  className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center gap-3 active:bg-gray-100 transition-colors border-2 border-gray-200 shadow-sm hover:shadow-md"
                  style={{ minHeight: '120px' }}
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md border border-gray-200">
                    <Icon size={22} className="text-gray-700" strokeWidth={2.5} style={{ color: '#374151' }} />
                  </div>
                  <span className="text-sm font-semibold text-gray-900" style={{ color: '#111827' }}>
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* View Menu Button */}
        <button
          onClick={() => onNavigate('menu')}
          className="w-full bg-teal-500 font-bold text-lg py-4 rounded-xl mb-6 active:bg-teal-600 transition-colors shadow-lg hover:shadow-xl border-2 border-teal-600"
          style={{ minHeight: '56px', color: '#FFFFFF' }}
        >
          <span className="text-white drop-shadow-sm">View Full Menu</span>
        </button>

        {/* Info Card */}
        <div className="bg-gray-50 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Leaf size={20} className="text-gray-700" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Eco-friendly</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                All our packaging is 100% biodegradable and sustainable
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="home" onNavigate={onNavigate} />
    </div>
  );
}
