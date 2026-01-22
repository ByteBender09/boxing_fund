'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, Mail, CreditCard, QrCode, DollarSign, Shield, Lock, CheckCircle2 } from 'lucide-react';

interface PaymentModalProps {
  method: 'card' | 'qr' | null;
  onClose: () => void;
  onSubmit: (email: string) => void;
}

export default function PaymentModal({ method, onClose, onSubmit }: PaymentModalProps) {
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    amount: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email) {
      onSubmit(formData.email);
    } else {
      alert('Please enter your email address to track your donation and earn points.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto modal-scrollbar" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-[26px] font-bold text-gray-900 mb-1">Support This Fight</h2>
            <p className="text-[14px] text-gray-600">Secure payment processing</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email - Always Required */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <label htmlFor="email" className="block text-[16px] font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#00B140]" />
              Email Address <span className="text-[#00B140]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all text-[16px]"
              placeholder="your.email@example.com"
              required
            />
            <p className="text-[14px] text-gray-600 mt-2 leading-relaxed">
              Your email is used to track donations, store points, and create your account.
            </p>
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="block text-[16px] font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#00B140]" />
              Donation Amount ($)
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              min="1"
              step="1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all text-[26px] font-semibold"
              placeholder="0.00"
              required
            />
          </div>

          {method === 'card' && (
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 space-y-5">
              <h3 className="text-[18px] font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-gray-600" />
                Card Details
              </h3>
              
              <div>
                <label htmlFor="cardholderName" className="block text-[16px] font-semibold text-gray-700 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  id="cardholderName"
                  name="cardholderName"
                  value={formData.cardholderName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all text-[16px]"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="cardNumber" className="block text-[16px] font-semibold text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all font-mono text-[16px]"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expiryDate" className="block text-[16px] font-semibold text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all font-mono text-[16px]"
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                </div>
                <div>
                  <label htmlFor="cvv" className="block text-[16px] font-semibold text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all font-mono text-[16px]"
                    placeholder="123"
                    maxLength={4}
                  />
                </div>
              </div>
            </div>
          )}

          {method === 'qr' && (
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
              <h3 className="text-[18px] font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                QR Code Payment Instructions
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-[16px] text-gray-700 mb-6 leading-relaxed">
                <li>Scan the QR code with your banking app</li>
                <li>Enter the donation amount: <strong className="text-gray-900">${formData.amount || '0.00'}</strong></li>
                <li>In the transfer description, include: <strong className="text-gray-900">{formData.email || 'your email'}</strong> and <strong className="text-gray-900">"FanNet Donation"</strong></li>
                <li>Complete the transfer</li>
              </ol>
              <div className="bg-white rounded-lg p-6 border border-blue-200 flex items-center justify-center">
                <Image
                  src="https://fragrant.mobiletransaction.org/wp-content/uploads/2019/09/qr-code-for-wikipedia.png.webp"
                  alt="QR Code for Payment"
                  width={200}
                  height={200}
                  className="w-48 h-48 object-contain"
                  unoptimized
                />
              </div>
            </div>
          )}

          <div className="bg-green-50 rounded-xl p-4 border border-green-100">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[16px] text-gray-800 leading-relaxed">
                  <strong className="text-green-900">Points System:</strong> Your donation will be stored as points in your account. 
                  You can use these points for future donations. After submitting, you'll receive a magic link via email to create your account.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-5 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-[16px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-5 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-[16px]"
            >
              {method === 'qr' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Confirm & Get Link
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Donate Now
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[14px] text-gray-500 pt-2">
            <Shield className="w-4 h-4" />
            <span>Secure payment processing. This is a demo.</span>
          </div>
        </form>
      </div>
    </div>
  );
}
