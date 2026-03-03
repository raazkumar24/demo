import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Membership() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Gym Only',
      price: { monthly: 2500, quarterly: 6500, yearly: 22000 },
      features: ['Full Gym Access', 'Cardio & Strength Area', 'Locker Facility', 'Free Diet Plan'],
      popular: false,
    },
    {
      name: 'Gym + Pool',
      price: { monthly: 4000, quarterly: 10500, yearly: 35000 },
      features: ['Everything in Gym Only', 'Unlimited Pool Access', 'Steam & Sauna', 'Group Classes'],
      popular: true,
    },
    {
      name: 'Premium Access',
      price: { monthly: 6000, quarterly: 16000, yearly: 55000 },
      features: ['Everything in Gym + Pool', 'Personal Trainer (3 sessions/week)', 'Nutritionist Consultation', 'Priority Booking'],
      popular: false,
    },
  ];

  return (
    <section id="plans" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]"
          >
            Choose Your <span className="text-[#1CA7A6]">Transformation</span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Flexible plans designed to fit your lifestyle and fitness goals.
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center mt-10">
            <div className="glass-card p-1 rounded-full inline-flex border-gray-200 bg-gray-50">
              {['monthly', 'quarterly', 'yearly'].map((cycle) => (
                <button
                  key={cycle}
                  onClick={() => setBillingCycle(cycle as any)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                    billingCycle === cycle
                      ? 'bg-[#1CA7A6] text-white shadow-md'
                      : 'text-gray-600 hover:text-[#1E1E1E]'
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-white border-2 border-[#1CA7A6] shadow-xl scale-105 z-10'
                  : 'glass-card border-gray-100 hover:border-[#1CA7A6]/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#1CA7A6] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-[#1E1E1E] mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-[#1E1E1E]">₹{plan.price[billingCycle].toLocaleString()}</span>
                <span className="text-gray-500 text-sm">/{billingCycle === 'monthly' ? 'mo' : billingCycle === 'quarterly' ? '3mo' : 'yr'}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600">
                    <div className="w-5 h-5 rounded-full bg-[#1CA7A6]/10 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-[#1CA7A6]" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/plans"
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 flex justify-center ${
                  plan.popular
                    ? 'bg-[#1CA7A6] text-white hover:bg-[#158584] hover:shadow-md'
                    : 'bg-white text-[#1E1E1E] border border-gray-200 hover:border-[#1CA7A6] hover:text-[#1CA7A6]'
                }`}
              >
                Select Plan
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
