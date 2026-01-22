'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, CreditCard, QrCode, Shield, X, ChevronRight, Trophy, Mail, DollarSign, Calendar, MapPin, Users, Award, ArrowRight } from 'lucide-react';
import BidModal from '@/components/BidModal';
import PaymentModal from '@/components/PaymentModal';

export default function Home() {
  const [bidModalOpen, setBidModalOpen] = useState<string | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'qr' | null>(null);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [bids, setBids] = useState({
    'lunch': 500,
    'gloves': 750,
    'training': 300,
    'locker': 1200
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBidSubmit = (itemId: string, amount: number) => {
    setBids(prev => ({
      ...prev,
      [itemId]: Math.max(prev[itemId as keyof typeof prev] || 0, amount)
    }));
    setBidModalOpen(null);
  };

  const handlePaymentSubmit = (email: string) => {
    setEmailSubmitted(true);
    setPaymentModalOpen(false);
    setPaymentMethod(null);
  };

  const openPaymentModal = (method: 'card' | 'qr') => {
    setPaymentMethod(method);
    setPaymentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#00B140] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <div className="text-[18px] font-semibold text-gray-900">FanNet</div>
            </div>
            <button
              onClick={() => scrollToSection('funding')}
              className="px-5 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors text-[14px]"
            >
              Fund Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Boxer Portrait */}
            <div className="relative">
              <div className="aspect-[4/5] max-w-[240px] mx-auto rounded-2xl overflow-hidden shadow-lg bg-gray-100">
        <Image
                  src="https://media.gettyimages.com/id/481577126/photo/real-boxer.jpg?s=612x612&w=gi&k=20&c=w1Uj10VOnH3hpq8MUceORL8Jc4FE_TG_EfEH8rswKZk="
                  alt="Marcus Johnson - Heavyweight Champion"
                  width={240}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Right: Personal Message */}
            <div>
              <h1 className="text-[26px] font-bold text-gray-900 mb-4 leading-tight">
                Marcus Johnson - Heavyweight Champion
          </h1>
              <p className="text-[16px] text-gray-600 leading-relaxed mb-4">
                Hey fans, I'm preparing for the biggest fight of my career - a WBC Heavyweight Championship bout against David Martinez on March 15, 2026 at T-Mobile Arena in Las Vegas.
              </p>
              <p className="text-[16px] text-gray-600 leading-relaxed mb-6">
                This fight means everything to me. Your support helps cover training costs, nutrition, equipment, and all the preparation needed to step into that ring at my absolute best. Every contribution brings me one step closer to defending my title and making you all proud. Together, we can make this happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => scrollToSection('funding')}
                  className="px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all text-[16px] flex items-center justify-center gap-2"
                >
                  Let's Fund
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('event-details')}
                  className="px-6 py-3 bg-white text-gray-900 font-medium rounded-lg border border-gray-300 hover:border-gray-400 transition-all text-[16px]"
                >
                  See Match Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Information Bar */}
      <section className="py-8 px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-gray-300 uppercase tracking-wide mb-1">Promoter</p>
                <p className="text-[16px] font-semibold text-white">Top Rank Promotions</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-gray-300 uppercase tracking-wide mb-1">Commission</p>
                <p className="text-[16px] font-semibold text-white">Nevada State Athletic Commission</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-gray-300 uppercase tracking-wide mb-1">Venue</p>
                <p className="text-[16px] font-semibold text-white">T-Mobile Arena, Las Vegas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-gray-300 uppercase tracking-wide mb-1">Date</p>
                <p className="text-[16px] font-semibold text-white">March 15, 2026 • 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Match Card */}
      <section id="event-details" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
            <h2 className="text-[26px] font-bold text-gray-900 mb-2">Championship Fight Details</h2>
            <p className="text-gray-600 text-[16px]">
              Everything you need to know about my upcoming WBC Heavyweight Championship defense
            </p>
          </div>

          {/* Main Match Card - Light Theme Template Design */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            {/* Match Info Header */}
            <div className="bg-gray-50 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200">
              <div className="text-[#00B140] font-bold text-[16px] sm:text-[18px]">
                MAIN EVENT • HEAVYWEIGHT • 12 ROUNDS
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <span className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-[14px] rounded-full">March 15, 2026 • 8:00 PM</span>
                <span className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-[14px] rounded-full">T-Mobile Arena, Las Vegas</span>
                <span className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-[14px] rounded-full">Nevada, USA</span>
              </div>
            </div>

            {/* Fighters Card */}
            <div className="relative bg-white p-4 sm:p-6">
              <div className="grid md:grid-cols-2 gap-4 relative">
                {/* Fighter A - Left (Red Corner) */}
                <div className="relative bg-white rounded-xl overflow-hidden border-2 border-red-500 shadow-md">
                  <div className="flex flex-col sm:flex-row">
                    {/* Fighter Image - Left Side */}
                    <div className="relative w-full sm:w-32 h-48 sm:h-auto bg-gray-100 flex-shrink-0">
                      <Image
                        src="https://media.gettyimages.com/id/481577126/photo/real-boxer.jpg?s=612x612&w=gi&k=20&c=w1Uj10VOnH3hpq8MUceORL8Jc4FE_TG_EfEH8rswKZk="
                        alt="Marcus Johnson"
                        width={128}
                        height={192}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                    {/* Fighter Info - Right Side */}
                    <div className="flex-1 bg-red-50 p-4 sm:p-5 flex flex-col justify-center">
                      <div className="mb-3">
                        <span className="inline-block px-2 py-1 bg-red-600 text-white text-[12px] font-bold rounded mb-2">RED CORNER</span>
                        <h4 className="text-[20px] sm:text-[24px] font-bold text-gray-900 mb-2">MARCUS JOHNSON</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 text-[14px] rounded-full">24-2-1</span>
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 text-[14px] rounded-full">220 lbs</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VS Badge - Center */}
                <div className="hidden md:flex absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center shadow-lg">
                    <span className="text-[18px] font-black text-gray-700">VS</span>
                  </div>
                </div>

                {/* Fighter B - Right (Blue Corner) */}
                <div className="relative bg-white rounded-xl overflow-hidden border-2 border-blue-500 shadow-md">
                  <div className="flex flex-col sm:flex-row-reverse">
                    {/* Fighter Image - Right Side */}
                    <div className="relative w-full sm:w-32 h-48 sm:h-auto bg-gray-100 flex-shrink-0">
                      <Image
                        src="https://media.gettyimages.com/id/481577126/photo/real-boxer.jpg?s=612x612&w=gi&k=20&c=w1Uj10VOnH3hpq8MUceORL8Jc4FE_TG_EfEH8rswKZk="
                        alt="David Martinez"
                        width={128}
                        height={192}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                    {/* Fighter Info - Left Side */}
                    <div className="flex-1 bg-blue-50 p-4 sm:p-5 flex flex-col justify-center">
                      <div className="mb-3">
                        <span className="inline-block px-2 py-1 bg-blue-600 text-white text-[12px] font-bold rounded mb-2">BLUE CORNER</span>
                        <h4 className="text-[20px] sm:text-[24px] font-bold text-gray-900 mb-2">DAVID MARTINEZ</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 text-[14px] rounded-full">22-3-0</span>
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 text-[14px] rounded-full">218 lbs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile VS Badge */}
              <div className="md:hidden flex justify-center my-4">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center shadow-md">
                  <span className="text-[16px] font-black text-gray-700">VS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bidding Section */}
      <section id="bidding" className="py-16 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[26px] font-bold text-gray-900 mb-2">Exclusive Fan Experiences</h2>
            <p className="text-gray-600 text-[14px]">
              Bid on unique opportunities and exclusive experiences from my fight
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'lunch', title: 'Post-Fight Meet & Greet', desc: 'Join me for an exclusive post-fight meal and conversation after the championship bout.', currentBid: bids.lunch, gradient: 'from-orange-500 to-red-500' },
              { id: 'gloves', title: 'Signed Championship Gloves', desc: 'Authentic boxing gloves worn and signed by me after the fight.', currentBid: bids.gloves, gradient: 'from-blue-500 to-purple-500' },
              { id: 'training', title: 'Training Camp Access', desc: 'Exclusive behind-the-scenes access to my training camp before the fight.', currentBid: bids.training, gradient: 'from-green-500 to-teal-500' },
              { id: 'locker', title: 'Pre-Fight Locker Room Visit', desc: 'VIP access to my locker room before the fight for a personal meet-up.', currentBid: bids.locker, gradient: 'from-pink-500 to-rose-500' }
            ].map((item) => (
              <div key={item.id} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}></div>
                <div className="relative p-6 text-white min-h-[280px] flex flex-col">
                  <h3 className="text-[18px] font-bold mb-2">{item.title}</h3>
                  <p className="text-[14px] text-white/90 mb-4 leading-relaxed flex-grow">{item.desc}</p>
                  <div className="mb-4 p-3 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                    <p className="text-[14px] text-white/80 mb-1 uppercase tracking-wide font-semibold">Current Highest Bid</p>
                    <p className="text-[26px] font-bold">${item.currentBid.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => setBidModalOpen(item.id)}
                    className="w-full px-4 py-2.5 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all text-[16px]"
                  >
                    Place a Bid
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding & Payment Section */}
      <section id="funding" className="py-20 px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[26px] font-bold text-gray-900 mb-3">Support My Championship Fight</h2>
            <p className="text-[16px] text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Your contribution helps cover training costs, nutrition, equipment, and all the preparation needed for this WBC Heavyweight Championship defense. 
              Every donation is stored as points that you can use for future support, and top supporters receive exclusive rewards.
            </p>
          </div>

          {/* Main Payment Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden mb-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00B140] to-[#00A03A] px-8 py-6">
              <h3 className="text-[18px] font-bold text-white mb-1">Make a Donation</h3>
              <p className="text-[14px] text-white/90">Choose your preferred payment method</p>
            </div>

            {/* Payment Methods */}
            <div className="p-6">
              <div className="space-y-4">
                <button
                  onClick={() => openPaymentModal('card')}
                  className="w-full flex items-center justify-between p-5 border-2 border-gray-200 rounded-xl hover:border-[#00B140] hover:bg-green-50/50 transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-[16px] mb-1">Visa / MasterCard</div>
                      <div className="text-[14px] text-gray-500">Pay securely with credit or debit card</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#00B140] transition-colors" />
                </button>

                <button
                  onClick={() => openPaymentModal('qr')}
                  className="w-full flex items-center justify-between p-5 border-2 border-gray-200 rounded-xl hover:border-[#00B140] hover:bg-green-50/50 transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-md">
                      <QrCode className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-[16px] mb-1">QR Code Payment</div>
                      <div className="text-[14px] text-gray-500">Scan to pay via bank transfer</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#00B140] transition-colors" />
                </button>
              </div>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 border border-blue-100 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#00B140] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-[16px] font-semibold text-gray-900 mb-2">FanNet protects your donation</p>
                <p className="text-[14px] text-gray-600 leading-relaxed">
                  We guarantee you a full refund for up to a year in the rare case that fraud occurs. See our FanNet Giving Guarantee.
                </p>
              </div>
            </div>
          </div>

          {emailSubmitted && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-[18px] font-bold text-green-900 mb-2">
                Thank you for your support!
              </p>
              <p className="text-[14px] text-gray-700">
                We've sent you a magic link to create your account and track your donations.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Promises / Rewards Section */}
      <section id="rewards" className="py-16 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[26px] font-bold text-gray-900 mb-2">Top Supporter Rewards</h2>
            <p className="text-[14px] text-gray-600">
              Exclusive rewards for my highest supporters - thank you for believing in me
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { rank: 1, name: 'Top 1 Supporter', gift: 'VIP Tickets to the Fight' },
              { rank: 2, name: 'Top 2 Supporter', gift: 'Signed Boxing Gloves' },
              { rank: 3, name: 'Top 3 Supporter', gift: 'Personal Shoutout Video' }
            ].map((level) => (
              <div key={level.rank} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-all">
                <div className="text-center mb-4">
                  <Trophy className={`w-12 h-12 mx-auto mb-3 ${level.rank === 1 ? 'text-yellow-500' : level.rank === 2 ? 'text-gray-400' : 'text-orange-400'}`} />
                  <div className={`inline-block px-4 py-1 ${level.rank === 1 ? 'bg-yellow-100 text-yellow-700' : level.rank === 2 ? 'bg-gray-100 text-gray-700' : 'bg-orange-100 text-orange-700'} font-bold rounded-full text-[14px]`}>
                    #{level.rank}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-[18px] font-bold text-gray-900 mb-2">{level.name}</h3>
                  <p className="text-[16px] text-gray-700">{level.gift}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-[18px] font-semibold mb-3 text-[#00B140]">
                FanNet
              </h3>
              <p className="text-[16px] text-gray-400 leading-relaxed">Supporting boxers, one fight at a time.</p>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-[16px]">Legal</h4>
              <ul className="space-y-2 text-[16px] text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-[16px]">Contact</h4>
              <p className="text-[16px] text-gray-400">support@fannet.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-[14px] text-gray-400">
            <p>&copy; 2026 FanNet. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {bidModalOpen && (
        <BidModal
          itemId={bidModalOpen}
          currentBid={bids[bidModalOpen as keyof typeof bids]}
          onClose={() => setBidModalOpen(null)}
          onSubmit={(amount) => handleBidSubmit(bidModalOpen, amount)}
        />
      )}

      {paymentModalOpen && (
        <PaymentModal
          method={paymentMethod}
          onClose={() => {
            setPaymentModalOpen(false);
            setPaymentMethod(null);
          }}
          onSubmit={handlePaymentSubmit}
        />
      )}
    </div>
  );
}
