import { Home, Menu, ShoppingCart, MapPin } from 'lucide-react';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home' as Screen, icon: Home, label: 'Home' },
    { id: 'menu' as Screen, icon: Menu, label: 'Menu' },
    { id: 'cart' as Screen, icon: ShoppingCart, label: 'Cart' },
    { id: 'track' as Screen, icon: MapPin, label: 'Track' },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-3">
      <div className="flex justify-around items-center">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 transition-colors py-2 px-3 rounded-lg active:bg-gray-50"
              style={{ minWidth: '60px', minHeight: '60px' }}
            >
              <Icon 
                size={24} 
                className={isActive ? 'text-teal-500' : 'text-gray-500'}
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? '#14B8A6' : '#6B7280' }}
              />
              <span 
                className={`text-xs font-semibold ${isActive ? 'text-teal-500' : 'text-gray-500'}`}
                style={{ color: isActive ? '#14B8A6' : '#6B7280' }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
