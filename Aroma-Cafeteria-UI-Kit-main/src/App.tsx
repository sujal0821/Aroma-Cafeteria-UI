import { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { MenuScreen } from './components/MenuScreen';
import { CartScreen } from './components/CartScreen';
import { TrackingScreen } from './components/TrackingScreen';
import { PaymentScreen } from './components/PaymentScreen';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: { id: string; name: string; price: number }) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(i => i.id !== id));
    } else {
      setCartItems(prev => 
        prev.map(i => i.id === id ? { ...i, quantity } : i)
      );
    }
  };

  const calculateTotal = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tipAmount = subtotal * 0.10; // 10% default tip
    return subtotal + tipAmount;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative">
        {currentScreen === 'home' && (
          <HomeScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'menu' && (
          <MenuScreen 
            onNavigate={setCurrentScreen}
            onAddToCart={addToCart}
          />
        )}
        {currentScreen === 'cart' && (
          <CartScreen 
            onNavigate={setCurrentScreen}
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
          />
        )}
        {currentScreen === 'payment' && (
          <PaymentScreen 
            onNavigate={setCurrentScreen}
            totalAmount={calculateTotal()}
          />
        )}
        {currentScreen === 'track' && (
          <TrackingScreen onNavigate={setCurrentScreen} />
        )}
      </div>
    </div>
  );
}
