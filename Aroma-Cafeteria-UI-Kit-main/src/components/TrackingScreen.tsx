import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  Package,
  ChefHat,
} from "lucide-react";
import { BottomNav } from "./BottomNav";
import { useEffect, useState } from "react";

type Screen = "home" | "menu" | "cart" | "track" | "payment";

interface TrackingScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function TrackingScreen({
  onNavigate,
}: TrackingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Simulate order progress
    const timer1 = setTimeout(() => setCurrentStep(1), 3000);
    const timer2 = setTimeout(() => setCurrentStep(2), 6000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const steps = [
    {
      id: "confirmed",
      label: "Order Confirmed",
      description: "Payment successful",
      icon: CheckCircle2,
    },
    {
      id: "preparing",
      label: "Preparing",
      description: "Your order is being prepared",
      icon: ChefHat,
    },
    {
      id: "ready",
      label: "Ready for Pickup",
      description: "Your order is ready",
      icon: Package,
    },
  ];

  const getEstimatedTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 15);
    return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Clean Header */}
      <div className="px-6 pt-12 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("home")}
            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center active:bg-gray-300 transition-colors shadow-sm border-2 border-gray-300"
            style={{ minWidth: '40px', minHeight: '40px' }}
          >
            <ArrowLeft size={20} className="text-gray-800" strokeWidth={2.5} style={{ color: '#1F2937' }} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Order Status</h1>
        </div>
      </div>

      {/* Order Status */}
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-24">
        {/* Success Message */}
        <div className="bg-green-50 rounded-2xl p-6 mb-6 text-center border border-green-100">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 size={24} className="text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">Order Confirmed</h2>
          <p className="text-sm text-gray-600">Thank you for your order</p>
        </div>

        {/* Estimated Time Card */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Estimated pickup</p>
              <p className="text-xl font-semibold text-gray-900">{getEstimatedTime()}</p>
            </div>
            <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center shadow-md border-2 border-teal-300">
              <Clock size={24} className="text-teal-600" strokeWidth={2.5} style={{ color: '#0D9488' }} />
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Progress</h3>
          <div className="space-y-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;
              const isActive = index <= currentStep;
              const isCurrent = index === currentStep;

              return (
                <div key={step.id} className="flex gap-3">
                  {/* Icon Column */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? "bg-teal-500"
                          : "bg-gray-100"
                      }`}
                    >
                      <Icon
                        size={18}
                        className={
                          isActive
                            ? "text-white"
                            : "text-gray-400"
                        }
                        strokeWidth={2}
                      />
                    </div>
                    {!isLast && (
                      <div
                        className={`w-px h-8 transition-all duration-500 mt-2 ${
                          isActive ? "bg-teal-500" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>

                  {/* Label Column */}
                  <div className="flex-1 pt-1">
                    <h4
                      className={`text-sm font-semibold mb-0.5 transition-all duration-300 ${
                        isActive
                          ? "text-gray-900"
                          : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </h4>
                    <p className={`text-xs transition-all duration-300 ${
                      isActive ? "text-gray-600" : "text-gray-400"
                    }`}>
                      {step.description}
                    </p>
                    {isCurrent && (
                      <div className="mt-2 flex items-center gap-1.5">
                        <div className="flex gap-0.5">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                        <span className="text-[10px] font-medium text-teal-600">In Progress</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Back to Home Button */}
        <button 
          onClick={() => onNavigate("home")}
          className="mt-8 w-full bg-teal-500 font-bold text-lg py-4 rounded-xl active:bg-teal-600 transition-colors shadow-lg border-2 border-teal-600"
          style={{ minHeight: '56px', color: '#FFFFFF' }}
        >
          <span className="text-white drop-shadow-sm">Back to Home</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        currentScreen="track"
        onNavigate={onNavigate}
      />
    </div>
  );
}