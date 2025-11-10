import React, { useState, ChangeEvent, FormEvent } from 'react';
import { ArrowLeft, Lock, CreditCard } from 'lucide-react';

type Screen = 'home' | 'menu' | 'cart' | 'track' | 'payment';

interface PaymentScreenProps {
  onNavigate: (screen: Screen) => void;
  totalAmount: number;
}

export function PaymentScreen({ onNavigate, totalAmount }: PaymentScreenProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.substring(0, 19); // 16 digits + 3 spaces
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value.replace(/\D/g, ''));
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setExpiryDate(formatted);
  };

  const handleCvvChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCvv(value.substring(0, 3));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onNavigate('track');
    }, 2000);
  };

  const isFormValid = cardNumber.replace(/\s/g, '').length === 16 && 
                      expiryDate.length === 5 && 
                      cvv.length === 3 && 
                      cardName.trim().length > 0;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Clean Header */}
      <div className="px-6 pt-12 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => onNavigate('cart')}
            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center active:bg-gray-300 transition-colors shadow-sm border-2 border-gray-300"
            style={{ minWidth: '40px', minHeight: '40px' }}
          >
            <ArrowLeft size={20} className="text-gray-800" strokeWidth={2.5} style={{ color: '#1F2937' }} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Payment</h1>
        </div>
        
        {/* Stripe Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500">Secured by</span>
            <span className="text-sm font-semibold text-[#635BFF]">stripe</span>
          </div>
          <span className="text-base font-semibold text-gray-900">₹{totalAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Form */}
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Card Information */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Card number
            </label>
            <div className="relative">
              <input
                type="text"
                value={cardNumber}
                onChange={handleCardNumberChange}
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#635BFF] focus:ring-1 focus:ring-[#635BFF] focus:outline-none text-sm"
                required
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                <div className="w-7 h-5 bg-gradient-to-br from-[#EB001B] to-[#F79E1B] rounded opacity-40"></div>
                <div className="w-7 h-5 bg-gradient-to-br from-[#1434CB] to-[#0066CC] rounded opacity-40"></div>
              </div>
            </div>
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">
                Expiry date
              </label>
              <input
                type="text"
                value={expiryDate}
                onChange={handleExpiryChange}
                placeholder="MM / YY"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#635BFF] focus:ring-1 focus:ring-[#635BFF] focus:outline-none text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">
                Security code
              </label>
              <input
                type="text"
                value={cvv}
                onChange={handleCvvChange}
                placeholder="CVV"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#635BFF] focus:ring-1 focus:ring-[#635BFF] focus:outline-none text-sm"
                required
              />
            </div>
          </div>

          {/* Cardholder Name */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Name on card
            </label>
            <input
              type="text"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="Full name"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#635BFF] focus:ring-1 focus:ring-[#635BFF] focus:outline-none text-sm"
              required
            />
          </div>

          {/* Test Card Info */}
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
            <p className="text-xs font-medium text-gray-700 mb-2">Test cards:</p>
            <div className="space-y-1 text-xs text-gray-500">
              <p>4242 4242 4242 4242 (Visa)</p>
              <p>5555 5555 5555 4444 (Mastercard)</p>
              <p className="text-[10px] pt-1">Any future date • Any 3 digits</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid || isProcessing}
            className={`w-full font-bold text-lg py-4 rounded-xl transition-all ${
              isFormValid && !isProcessing
                ? 'bg-teal-500 hover:bg-teal-600 active:bg-teal-700 shadow-lg border-2 border-teal-600'
                : 'bg-gray-300 border-2 border-gray-400 cursor-not-allowed'
            }`}
            style={{ 
              minHeight: '56px',
              backgroundColor: isFormValid && !isProcessing ? '#14B8A6' : '#D1D5DB',
              borderColor: isFormValid && !isProcessing ? '#0D9488' : '#9CA3AF',
              borderWidth: '2px',
              borderStyle: 'solid'
            }}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span style={{ color: '#FFFFFF', fontWeight: '700' }}>Processing...</span>
              </div>
            ) : (
              <span style={{ 
                color: isFormValid && !isProcessing ? '#FFFFFF' : '#6B7280',
                fontWeight: '800',
                fontSize: '18px',
                textShadow: isFormValid && !isProcessing ? '0 2px 4px rgba(0,0,0,0.2)' : 'none'
              }}>
                Pay ₹{totalAmount.toFixed(2)}
              </span>
            )}
          </button>
          
          {/* Security Notice */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <Lock size={12} className="text-gray-400" />
            <p className="text-xs text-gray-500">
              Secured by Stripe
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

