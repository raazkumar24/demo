import { motion } from 'motion/react';
import { Droplets, Info, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';
import PoolBooking from '../components/PoolBooking';

export default function PoolPage() {
  const poolRules = [
    'Shower before entering the pool.',
    'Proper swimming attire is mandatory (no cotton clothes).',
    'Swimming caps are required for all members with long hair.',
    'No diving in the shallow end.',
    'Children under 12 must be accompanied by an adult.',
    'No food or glass containers on the pool deck.',
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1CA7A6]/5 to-transparent z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-heading mb-6 text-[#1E1E1E]"
          >
            Aquatic <span className="text-[#1CA7A6]">Excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Dive into luxury with our Olympic-sized, temperature-controlled, ozone-treated swimming pool.
          </motion.p>
        </div>
      </section>

      {/* Pool Details & Safety */}
      <section className="py-24 bg-[#F5F7FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?q=80&w=1974&auto=format&fit=crop"
                alt="Swimming Pool"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F5F7FA] via-transparent to-transparent opacity-60"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">
                Unmatched <span className="text-[#1CA7A6]">Hygiene & Safety</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our pool utilizes advanced ozone purification technology, ensuring crystal clear water that is gentle on your skin and eyes, eliminating the harsh effects of traditional chlorine pools.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <Info className="text-[#1CA7A6] mb-4" size={32} />
                  <h4 className="font-bold text-[#1E1E1E] mb-2">Dimensions</h4>
                  <p className="text-gray-600 text-sm">25m Length x 12m Width<br/>Depth: 3ft to 6ft</p>
                </div>
                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <ShieldCheck className="text-[#1CA7A6] mb-4" size={32} />
                  <h4 className="font-bold text-[#1E1E1E] mb-2">Safety First</h4>
                  <p className="text-gray-600 text-sm">Certified lifeguards on duty during all operational hours.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timings & Rules */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Timings */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-3xl border-gray-100 bg-white shadow-md"
            >
              <div className="flex items-center gap-4 mb-8">
                <Clock className="text-[#1CA7A6]" size={36} />
                <h3 className="text-2xl font-bold font-heading text-[#1E1E1E]">Pool Timings</h3>
              </div>
              <ul className="space-y-4 text-gray-600">
                <li className="flex justify-between border-b border-gray-100 pb-4">
                  <span className="font-medium">Morning Session</span>
                  <span className="text-[#1CA7A6] font-medium">06:00 AM - 10:00 AM</span>
                </li>
                <li className="flex justify-between border-b border-gray-100 pb-4">
                  <span className="font-medium">Ladies Only Batch</span>
                  <span className="text-[#1CA7A6] font-medium">10:00 AM - 12:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-gray-100 pb-4">
                  <span className="font-medium">Maintenance (Closed)</span>
                  <span className="text-gray-400">12:00 PM - 03:00 PM</span>
                </li>
                <li className="flex justify-between pt-2">
                  <span className="font-medium">Evening Session</span>
                  <span className="text-[#1CA7A6] font-medium">03:00 PM - 09:00 PM</span>
                </li>
              </ul>
            </motion.div>

            {/* Rules */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-10 rounded-3xl border-gray-100 bg-white shadow-md"
            >
              <div className="flex items-center gap-4 mb-8">
                <AlertTriangle className="text-yellow-500" size={36} />
                <h3 className="text-2xl font-bold font-heading text-[#1E1E1E]">Pool Rules</h3>
              </div>
              <ul className="space-y-4">
                {poolRules.map((rule, index) => (
                  <li key={index} className="flex gap-3 text-gray-600">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 shrink-0"></div>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Interface */}
      <PoolBooking />
    </div>
  );
}
