'use client';

import { useState } from 'react';
import { X, DollarSign } from 'lucide-react';

interface BidModalProps {
  itemId: string;
  currentBid: number;
  onClose: () => void;
  onSubmit: (amount: number) => void;
}

export default function BidModal({ itemId, currentBid, onClose, onSubmit }: BidModalProps) {
  const [bidAmount, setBidAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(bidAmount);
    if (amount && amount > currentBid) {
      onSubmit(amount);
    } else {
      alert(`Please enter a bid higher than the current bid of $${currentBid}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-[26px] font-bold text-gray-900">Place a Bid</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mb-6 p-5 bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-[14px] font-medium text-gray-600 mb-1 uppercase tracking-wide">Current Highest Bid</p>
          <p className="text-[26px] font-bold text-gray-900">${currentBid.toLocaleString()}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="bidAmount" className="block text-[16px] font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#00B140]" />
              Your Bid Amount ($)
            </label>
            <input
              type="number"
              id="bidAmount"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              min={currentBid + 1}
              step="1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 text-[26px] font-semibold transition-all"
              placeholder={`Minimum: $${currentBid + 1}`}
              required
            />
            <p className="text-[14px] text-gray-500 mt-2 leading-relaxed">
              Your bid must be higher than the current highest bid.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-5 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-[16px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-5 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors text-[16px]"
            >
              Submit Bid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
