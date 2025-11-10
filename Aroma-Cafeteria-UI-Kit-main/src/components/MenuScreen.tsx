import { ArrowLeft, Plus, ChefHat, Coffee, Soup, Flame, Utensils, Pizza, Sandwich, Cookie, Dessert, Wine, IceCream, Croissant, Egg, UtensilsCrossed } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { useState } from 'react';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

interface MenuScreenProps {
  onNavigate: (screen: Screen) => void;
  onAddToCart: (item: { id: string; name: string; price: number }) => void;
}

interface MenuItem {
  name: string;
  price: number;
}

interface MenuCategory {
  title: string;
  icon: any;
  items: MenuItem[];
}

export function MenuScreen({ onNavigate, onAddToCart }: MenuScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const menuData: MenuCategory[] = [
    {
      title: "Soup",
      icon: Soup,
      items: [
        { name: "Vegetable Manchow / Hot & Sour", price: 60.00 },
        { name: "Vegetable Clear Soup", price: 60.00 },
        { name: "Lemon Coriander Soup", price: 60.00 },
        { name: "Chi.Manchow / Chi. Hot & Sour Soup", price: 80.00 }
      ]
    },
    {
      title: "Starters & Main Course",
      icon: Flame,
      items: [
        { name: "Vegetable Manchurian", price: 120.00 },
        { name: "Vegetable Chilly Dry / Gravy", price: 120.00 },
        { name: "Paneer 65", price: 150.00 },
        { name: "Paneer Chilly Gravy/Dry", price: 140.00 },
        { name: "Mushroom Manchurian / Mushroom Chilly / Baby Corn Chilly", price: 150.00 },
        { name: "Chicken Oil Kabab(6 pieces)", price: 160.00 },
        { name: "Chicken Lollypop Schezwan Dry", price: 180.00 },
        { name: "Chicken 65", price: 150.00 },
        { name: "Chicken Lollypop (6 pieces)", price: 160.00 },
        { name: "Chicken Manchurian / Chilli / Crispy Dry/Gravy", price: 160.00 }
      ]
    },
    {
      title: "South Indian Snacks",
      icon: UtensilsCrossed,
      items: [
        { name: "Idli", price: 40.00 },
        { name: "Sada Dosa", price: 50.00 },
        { name: "Ghee Sada Dosa", price: 70.00 },
        { name: "Masala Dosa", price: 60.00 },
        { name: "Onion / Tomato / Masala Uttapam / Mysore Sada Dosa", price: 60.00 },
        { name: "Mysore Masala Dosa / Rava Sada Dosa", price: 70.00 },
        { name: "Ghee Masala Dosa / Rava Masala Dosa", price: 80.00 }
      ]
    },
    {
      title: "Indian Veg & Non-Veg Main Course",
      icon: ChefHat,
      items: [
        { name: "Chicken Masala 4 Pieces", price: 170.00 },
        { name: "Chicken Sukka", price: 170.00 },
        { name: "Chicken Handi / Kadai", price: 180.00 },
        { name: "Chicken Kolhapuri", price: 180.00 },
        { name: "Chicken Tikka Masala", price: 200.00 },
        { name: "Chicken Butter Masala 4 Pieces", price: 220.00 },
        { name: "Egg Masala", price: 90.00 },
        { name: "Dal Fry", price: 80.00 },
        { name: "Dal Tadka", price: 90.00 },
        { name: "Mix Veg", price: 90.00 },
        { name: "Veg Kadai / Handi", price: 100.00 },
        { name: "Baby Corn& Mushroom Masala", price: 130.00 },
        { name: "Paneer Masala", price: 150.00 },
        { name: "Paneer Butter Masala /Tikka Masala", price: 170.00 },
        { name: "Paneer Handi / Kadai", price: 170.00 },
        { name: "Mushroom Handi / Kadai", price: 160.00 },
        { name: "Green Peas Masala/Aloo Matar Masala", price: 100.00 },
        { name: "Aloo Jeera", price: 90.00 },
        { name: "Mushroom Masala", price: 140.00 }
      ]
    },
    {
      title: "Rice & Biryani",
      icon: Utensils,
      items: [
        { name: "Steamed Basmati Rice", price: 60.00 },
        { name: "Curd Rice", price: 60.00 },
        { name: "Jeera Rice", price: 75.00 },
        { name: "Dal Khichdi", price: 80.00 },
        { name: "Dal Khichdi Tadka", price: 90.00 },
        { name: "Veg Pulao", price: 100.00 },
        { name: "Paneer Pulao", price: 120.00 },
        { name: "Green Peas Pulao", price: 110.00 },
        { name: "Paneer Biryani", price: 170.00 },
        { name: "Veg Biryani", price: 150.00 },
        { name: "Egg Biryani", price: 160.00 },
        { name: "Chicken Tikka Biryani", price: 200.00 },
        { name: "Chicken Biryani", price: 180.00 }
      ]
    },
    {
      title: "Egg Preparations",
      icon: Egg,
      items: [
        { name: "Boiled Egg", price: 12.00 },
        { name: "Egg Omlet / Egg Bhurji / Half Fry Eggs", price: 60.00 },
        { name: "Egg Bhurji with Pav / Bread", price: 70.00 },
        { name: "Masala Omelette Pav / Bread", price: 70.00 }
      ]
    },
    {
      title: "Tandoori Starters",
      icon: Flame,
      items: [
        { name: "Mushroom Tikka", price: 140.00 },
        { name: "Paneer Tikka", price: 160.00 },
        { name: "Paneer Afghani Tikka", price: 160.00 },
        { name: "Paneer Kali Mirch Tikka", price: 160.00 },
        { name: "Chicken Tikka", price: 160.00 },
        { name: "Chicken Lasooni Kabab", price: 170.00 },
        { name: "Chicken Pahadi Kabab", price: 180.00 },
        { name: "Chicken Malai Tikka", price: 190.00 },
        { name: "Tandoori Lollypop", price: 180.00 }
      ]
    },
    {
      title: "Roti & Naan",
      icon: UtensilsCrossed,
      items: [
        { name: "Tandoori Roti", price: 20.00 },
        { name: "Tandoori Butter Roti", price: 25.00 },
        { name: "Naan", price: 30.00 },
        { name: "Butter Naan / Garlic Naan", price: 35.00 },
        { name: "Paneer Kulcha", price: 65.00 },
        { name: "Aloo Paratha", price: 45.00 },
        { name: "Paneer Paratha", price: 55.00 },
        { name: "Lachedar Paratha", price: 35.00 },
        { name: "Stuffed Paratha", price: 65.00 }
      ]
    },
    {
      title: "Between The Breads",
      icon: Sandwich,
      items: [
        { name: "Bread Butter", price: 40.00 },
        { name: "Toast Butter", price: 45.00 },
        { name: "Plain Veg Sandwich", price: 50.00 },
        { name: "Jam Butter Toast", price: 50.00 },
        { name: "Veg Cheese Grilled Sandwich", price: 90.00 },
        { name: "Tangy Paneer Sandwich / Spinach & Corn Sandwich", price: 130.00 },
        { name: "Grilled Chicken Sandwich", price: 160.00 }
      ]
    },
    {
      title: "Bakery",
      icon: Croissant,
      items: [
        { name: "Farmhouse Puff", price: 30.00 },
        { name: "Paneer Puff", price: 45.00 },
        { name: "Chicken Puff", price: 45.00 },
        { name: "Egg Puff", price: 30.00 },
        { name: "Pocket Pizza / Hot Roll", price: 55.00 },
        { name: "Paneer Bun", price: 45.00 },
        { name: "Paneer Kabab Roll", price: 75.00 },
        { name: "Paneer Roll", price: 65.00 }
      ]
    },
    {
      title: "Muffins & Donuts",
      icon: Cookie,
      items: [
        { name: "Choco Chips Muffins", price: 55.00 },
        { name: "Blueberry Muffins", price: 65.00 },
        { name: "Chocolate Donut", price: 55.00 },
        { name: "Choco Chip Donut", price: 65.00 },
        { name: "Fruit Cake / Plum Cake", price: 25.00 }
      ]
    },
    {
      title: "Brownie & Cakes",
      icon: Dessert,
      items: [
        { name: "Walnut Chocolate Brownie", price: 90.00 },
        { name: "Choco Chips Brownie", price: 80.00 },
        { name: "Black Forest/ Pineapple/ Chocolate Slice", price: 60.00 },
        { name: "Choco Chips Slice", price: 70.00 },
        { name: "Blueberry Cheese Cake", price: 100.00 },
        { name: "Dutch Truffle Cake (1/2 Kg)", price: 450.00 },
        { name: "Black Forest Cake (1/2 Kg)", price: 450.00 },
        { name: "Pineapple Cake (1/2 Kg)", price: 450.00 },
        { name: "Dutch Truffle Cake (1 Kg)", price: 800.00 },
        { name: "Black Forest Cake (1 Kg)", price: 800.00 },
        { name: "Pineapple Cake (1 Kg)", price: 800.00 }
      ]
    },
    {
      title: "Fresh Juices",
      icon: Wine,
      items: [
        { name: "Sweet Lime Juice", price: 40.00 },
        { name: "Orange / Mousami / Pineapple / Muskmelon Juice", price: 80.00 },
        { name: "Carrot Juice / Watermelon Juice", price: 75.00 },
        { name: "Pomegranate Juice", price: 170.00 },
        { name: "Mix Fruit Juice", price: 170.00 },
        { name: "Abc Juice (Apple Beetroot & Carrot)", price: 110.00 },
        { name: "Fresh Cut Fruits", price: 90.00 }
      ]
    },
    {
      title: "Milkshakes & Lassi",
      icon: IceCream,
      items: [
        { name: "Chocolate Milkshake", price: 70.00 },
        { name: "Apple / Chiku / Banana / Strawberry Milkshake", price: 80.00 },
        { name: "Papaya Milkshake", price: 80.00 },
        { name: "Mango Milkshake", price: 80.00 },
        { name: "Butter Milk", price: 20.00 },
        { name: "Sweet Lassi", price: 60.00 },
        { name: "Strawberry Lassi / Mango Lassi", price: 70.00 }
      ]
    },
    {
      title: "Hot Beverages",
      icon: Coffee,
      items: [
        { name: "Tea", price: 10.00 },
        { name: "Masala Tea / Green Tea", price: 15.00 },
        { name: "Filter Coffee", price: 15.00 },
        { name: "Hot Badam Milk", price: 50.00 },
        { name: "Cold Coffee / Hot Chocolate", price: 60.00 },
        { name: "Cold Coffee with Ice Cream", price: 75.00 }
      ]
    },
    {
      title: "Oriental Meals",
      icon: Utensils,
      items: [
        { name: "Vegetable Fried Rice", price: 100.00 },
        { name: "Paneer Fried Rice", price: 120.00 },
        { name: "Burnt Garlic Fried Rice", price: 110.00 },
        { name: "Veg Hakka Noodles", price: 100.00 },
        { name: "Veg Singapore Noodles", price: 110.00 },
        { name: "Veg Triple Rice With Gravy", price: 170.00 },
        { name: "Chicken Triple Rice With Gravy", price: 180.00 },
        { name: "Chicken Fried Rice/Hakka Noodles", price: 120.00 },
        { name: "Egg Fried Rice / Hakka Noodles", price: 110.00 }
      ]
    },
    {
      title: "Maggi",
      icon: Utensils,
      items: [
        { name: "Plain Maggi", price: 50.00 },
        { name: "Veg Maggi", price: 55.00 },
        { name: "Corn Maggi", price: 60.00 },
        { name: "Egg Maggi / Cheese Maggi", price: 70.00 },
        { name: "Chicken & Cheese Maggi", price: 80.00 }
      ]
    },
    {
      title: "Pasta",
      icon: Pizza,
      items: [
        { name: "Pasta In Aarabbiaata Sauce(Red)", price: 130.00 },
        { name: "Pasta In Sinful Cheese Sauce(White)", price: 130.00 },
        { name: "Pasta Tossed In Basil Pesto(Green)", price: 130.00 },
        { name: "Pasta Tossed In Pink Sauce(Pink)", price: 130.00 },
        { name: "Garlic Bread", price: 70.00 },
        { name: "Garlic Bread With Cheese", price: 100.00 }
      ]
    },
    {
      title: "Thin Crust Pizza",
      icon: Pizza,
      items: [
        { name: "Classic Margarita", price: 140.00 },
        { name: "Farm House Pizza", price: 150.00 },
        { name: "Italiano Pizza", price: 160.00 }
      ]
    },
    {
      title: "Arabian",
      icon: Utensils,
      items: [
        { name: "Falafel Shawarma", price: 110.00 },
        { name: "Chicken Shawarma", price: 120.00 },
        { name: "Chicken & Cheese Shawarma", price: 130.00 },
        { name: "Special Shawarma", price: 140.00 },
        { name: "Shawarma Platter", price: 170.00 },
        { name: "Hummus With Pita", price: 120.00 }
      ]
    },
    {
      title: "Kati Roll",
      icon: Sandwich,
      items: [
        { name: "Veg Cheese Roll", price: 100.00 },
        { name: "Paneer Chilly Roll", price: 140.00 },
        { name: "Paneer Roll", price: 110.00 },
        { name: "Egg Chicken Tikka Roll", price: 150.00 },
        { name: "Egg Roll", price: 100.00 },
        { name: "Peri Peri Mayo Chicken Wrap", price: 140.00 },
        { name: "Egg Cheese Roll", price: 120.00 },
        { name: "Chicken Roll", price: 130.00 }
      ]
    },
    {
      title: "Chaat Corner",
      icon: Flame,
      items: [
        { name: "Bhel Puri / Pani Puri", price: 50.00 },
        { name: "Sev Batata Puri", price: 50.00 },
        { name: "Samosa Chaat", price: 70.00 },
        { name: "Dahi Batata Puri", price: 70.00 },
        { name: "Chinese Bhel", price: 70.00 },
        { name: "Pav Bhaji", price: 80.00 },
        { name: "Paneer Pav Bhaji", price: 100.00 },
        { name: "Masala Pav", price: 70.00 },
        { name: "Tawa Pulao", price: 90.00 }
      ]
    },
    {
      title: "Indian Snacks",
      icon: Flame,
      items: [
        { name: "Samosa", price: 15.00 },
        { name: "Samosa Pav", price: 20.00 },
        { name: "Poori Bhaji", price: 60.00 },
        { name: "Chole Bhature", price: 80.00 }
      ]
    }
  ];

  const filteredData = selectedCategory 
    ? menuData.filter(cat => cat.title === selectedCategory)
    : menuData;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Clean Header */}
      <div className="px-6 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center active:bg-gray-300 transition-colors shadow-sm border-2 border-gray-300"
            style={{ minWidth: '40px', minHeight: '40px' }}
          >
            <ArrowLeft size={20} className="text-gray-800" strokeWidth={2.5} style={{ color: '#1F2937' }} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Menu</h1>
        </div>

        {/* Category Filter */}
        <div className="overflow-x-auto -mx-6 px-6 scrollbar-hide">
          <div className="flex gap-2 min-w-max pb-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap border-2 shadow-md ${
                selectedCategory === null
                  ? 'bg-teal-500 border-teal-600'
                  : 'bg-white border-gray-300 active:bg-gray-50 hover:border-gray-400'
              }`}
              style={{ 
                minHeight: '40px',
                color: selectedCategory === null ? '#FFFFFF' : '#374151'
              }}
            >
              <span style={{ color: selectedCategory === null ? '#FFFFFF' : '#374151', fontWeight: 'bold' }}>All</span>
            </button>
            {menuData.map((category) => (
              <button
                key={category.title}
                onClick={() => setSelectedCategory(category.title)}
                className={`px-4 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors border-2 shadow-md ${
                  selectedCategory === category.title
                    ? 'bg-teal-500 border-teal-600'
                    : 'bg-white border-gray-300 active:bg-gray-50 hover:border-gray-400'
                }`}
                style={{ 
                  minHeight: '40px',
                  color: selectedCategory === category.title ? '#FFFFFF' : '#374151'
                }}
              >
                <span style={{ color: selectedCategory === category.title ? '#FFFFFF' : '#374151', fontWeight: 'bold' }}>
                  {category.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <div className="space-y-6">
          {filteredData.map((category, catIndex) => (
            <div key={catIndex}>
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-3">
                <category.icon size={16} className="text-gray-600" strokeWidth={2} />
                <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  {category.title}
                </h2>
              </div>

              {/* Menu Items */}
              <div className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={`${catIndex}-${itemIndex}`}
                    className="bg-gray-50 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3">
                      {/* Food Item Image */}
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                        <span className="text-2xl">🍽️</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 mb-1 leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-base font-semibold text-teal-600">
                          ₹{item.price.toFixed(0)}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => onAddToCart({
                          id: `${catIndex}-${itemIndex}`,
                          name: item.name,
                          price: item.price
                        })}
                        className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center active:bg-teal-600 transition-colors flex-shrink-0 shadow-xl border-3 border-teal-600"
                        style={{ minWidth: '48px', minHeight: '48px', borderWidth: '3px' }}
                        title="Add to cart"
                      >
                        <Plus size={28} className="text-white" strokeWidth={4} style={{ color: '#FFFFFF', fontWeight: 'bold' }} />
                        <span className="sr-only">Add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="menu" onNavigate={onNavigate} />
    </div>
  );
}
