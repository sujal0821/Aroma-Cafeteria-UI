import { ArrowLeft, Clock, MapPin, Phone, Mail } from "lucide-react";
import { BottomNav } from "./BottomNav";

type Screen = "home" | "menu" | "cart" | "track" | "orderDetails";

interface OrderDetailsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function OrderDetailsScreen({ onNavigate }: OrderDetailsScreenProps) {
  // Sample order data - in a real app, this would come from props or state management
  const orderData = {
    orderNumber: "#2847",
    orderDate: "Nov 8, 2025",
    orderTime: "4:35 PM",
    estimatedPickup: "5:15 PM",
    status: "Preparing",
    items: [
      { id: "1", name: "Cappuccino", price: 4.50, quantity: 2 },
      { id: "2", name: "Croissant", price: 3.25, quantity: 1 },
      { id: "3", name: "Caesar Salad", price: 8.75, quantity: 1 },
    ],
    subtotal: 21.00,
    tip: 2.10,
    total: 23.10,
    location: {
      name: "Aroma Cafeteria - Main Campus",
      address: "123 University Ave, Building A",
    },
    contact: {
      phone: "(555) 123-4567",
      email: "support@aromacafe.com",
    },
  };

  return (
    <div className="h-full flex flex-col bg-[#F7F3EC]">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 flex items-center gap-4">
        <button
          onClick={() => onNavigate("track")}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm"
        >
          <ArrowLeft size={20} className="text-gray-800" />
        </button>
        <h1 className="text-gray-800">Order Details</h1>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-28">
        <div className="space-y-4">
          {/* Order Info Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-gray-800 text-xl font-semibold mb-1">
                  {orderData.orderNumber}
                </h2>
                <p className="text-gray-500 text-sm">
                  {orderData.orderDate} at {orderData.orderTime}
                </p>
              </div>
              <div className="px-4 py-2 bg-[#FFF4E6] rounded-full">
                <span className="text-[#FF9500] text-sm font-medium">
                  {orderData.status}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <Clock size={18} />
              <div>
                <p className="text-sm">Estimated pickup</p>
                <p className="text-gray-800 font-medium">
                  {orderData.estimatedPickup}
                </p>
              </div>
            </div>
          </div>

          {/* Order Items Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-800 font-semibold mb-4">Order Items</h3>
            <div className="space-y-4">
              {orderData.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-start pb-4 last:pb-0 last:border-0 border-b border-gray-100"
                >
                  <div className="flex-1">
                    <h4 className="text-gray-800 mb-1">{item.name}</h4>
                    <p className="text-gray-500 text-sm">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-gray-800 font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="mt-6 pt-4 border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${orderData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tip (10%)</span>
                <span>${orderData.tip.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-800 font-semibold text-lg pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>${orderData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Pickup Location Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-800 font-semibold mb-4">
              Pickup Location
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <MapPin size={20} className="text-[#4A7C59] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-800 font-medium">
                    {orderData.location.name}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {orderData.location.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-gray-800 font-semibold mb-4">
              Need Help?
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#EBF0E4] rounded-full flex items-center justify-center">
                  <Phone size={18} className="text-[#4A7C59]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Phone</p>
                  <p className="text-gray-800">{orderData.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#EBF0E4] rounded-full flex items-center justify-center">
                  <Mail size={18} className="text-[#4A7C59]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-gray-800">{orderData.contact.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button className="w-full bg-[#4A7C59] text-white py-4 rounded-full shadow-md hover:bg-[#3d6547] transition-colors">
              Report an Issue
            </button>
            <button
              onClick={() => onNavigate("track")}
              className="w-full bg-white text-[#4A7C59] py-4 rounded-full shadow-sm border border-[#4A7C59] hover:bg-[#F7F3EC] transition-colors"
            >
              Back to Tracking
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen="track" onNavigate={onNavigate} />
    </div>
  );
}



