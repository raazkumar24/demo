import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Droplets } from 'lucide-react';

export default function PoolBooking() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('1');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Booking request sent! We will confirm shortly.');
  };

  return (
    <section id="pool" className="py-24 relative overflow-hidden bg-[#F5F7FA]">
      {/* Animated Water Background */}
      <div className="absolute inset-0 z-0 opacity-10 mix-blend-multiply">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1CA7A6]/20 to-[#158584]/10"></div>
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-gray-200 mb-8">
              <Droplets size={16} className="text-[#1CA7A6]" />
              <span className="text-sm font-medium text-[#1CA7A6] uppercase tracking-wider">
                Premium Aquatic Center
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Dive Into <span className="text-[#1CA7A6]">Luxury</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Experience our Olympic-sized, temperature-controlled swimming pool. Perfect for professional training, aquatic therapy, or a refreshing weekend dip.
            </p>

            <ul className="space-y-4 mb-10">
              {['Ozone purification system', 'Dedicated lap lanes', 'Kids pool area', 'Poolside lounge & cafe'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600">
                  <div className="w-2 h-2 rounded-full bg-[#1CA7A6]"></div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-10 rounded-3xl border border-gray-100 relative overflow-hidden bg-white"
          >
            {/* Water Ripple Effect Overlay */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#1CA7A6]/10 rounded-full blur-3xl pointer-events-none"></div>

            <h3 className="text-2xl font-bold text-[#1E1E1E] mb-8 font-heading">Book Your Slot</h3>
            
            <form onSubmit={handleBooking} className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Select Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Time Slot</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] transition-colors appearance-none"
                    >
                      <option value="" disabled>Select Time</option>
                      <option value="06:00 AM">06:00 AM - 07:00 AM</option>
                      <option value="07:00 AM">07:00 AM - 08:00 AM</option>
                      <option value="08:00 AM">08:00 AM - 09:00 AM</option>
                      <option value="05:00 PM">05:00 PM - 06:00 PM</option>
                      <option value="06:00 PM">06:00 PM - 07:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Guests</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      required
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] transition-colors appearance-none"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#1CA7A6] text-white font-bold text-lg hover:bg-[#158584] hover:shadow-md transition-all duration-300 mt-4"
              >
                Confirm Booking
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
