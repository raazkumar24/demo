import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PlansPage() {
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

  const comparisonFeatures = [
    { name: 'Cardio Equipment', basic: true, standard: true, premium: true },
    { name: 'Free Weights', basic: true, standard: true, premium: true },
    { name: 'Locker Room', basic: true, standard: true, premium: true },
    { name: 'Swimming Pool', basic: false, standard: true, premium: true },
    { name: 'Steam & Sauna', basic: false, standard: true, premium: true },
    { name: 'Group Classes', basic: false, standard: true, premium: true },
    { name: 'Personal Training', basic: false, standard: false, premium: true },
    { name: 'Nutrition Plan', basic: false, standard: false, premium: true },
    { name: 'Guest Passes', basic: '0/mo', standard: '2/mo', premium: '5/mo' },
  ];

  const faqs = [
    { q: 'Can I freeze my membership?', a: 'Yes, quarterly memberships can be frozen for up to 15 days, and yearly memberships for up to 45 days.' },
    { q: 'Are personal training sessions included?', a: 'Only the Premium Access plan includes 3 personal training sessions per week. For other plans, it can be added for an additional fee.' },
    { q: 'What are the pool timings?', a: 'The pool is open from 6:00 AM to 9:00 PM daily. We recommend booking a slot during peak hours.' },
    { q: 'Is there a joining fee?', a: 'There is a one-time registration fee of ₹1000 for new members, which includes a fitness assessment and a starter kit.' },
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
            Membership <span className="text-[#1CA7A6]">Plans</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Invest in your health with our flexible, transparent pricing designed for every fitness level.
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-[#F5F7FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-16">
            <div className="glass-card p-1 rounded-full inline-flex border-gray-200 bg-white">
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
                    : 'glass-card border-gray-100 bg-white hover:border-[#1CA7A6]/30 shadow-sm'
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

                <button
                  className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#1CA7A6] text-white hover:bg-[#158584] hover:shadow-md'
                      : 'bg-white text-[#1E1E1E] border border-gray-200 hover:border-[#1CA7A6] hover:text-[#1CA7A6]'
                  }`}
                >
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Compare <span className="text-[#1CA7A6]">Features</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-6 text-gray-600 font-medium">Features</th>
                  <th className="py-4 px-6 text-[#1E1E1E] font-bold text-center">Gym Only</th>
                  <th className="py-4 px-6 text-[#1CA7A6] font-bold text-center">Gym + Pool</th>
                  <th className="py-4 px-6 text-yellow-600 font-bold text-center">Premium</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-600">{feature.name}</td>
                    <td className="py-4 px-6 text-center">
                      {typeof feature.basic === 'boolean' ? (
                        feature.basic ? <Check className="mx-auto text-[#1CA7A6]" size={20} /> : <X className="mx-auto text-gray-400" size={20} />
                      ) : (
                        <span className="text-gray-600">{feature.basic}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof feature.standard === 'boolean' ? (
                        feature.standard ? <Check className="mx-auto text-[#1CA7A6]" size={20} /> : <X className="mx-auto text-gray-400" size={20} />
                      ) : (
                        <span className="text-gray-600">{feature.standard}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof feature.premium === 'boolean' ? (
                        feature.premium ? <Check className="mx-auto text-yellow-500" size={20} /> : <X className="mx-auto text-gray-400" size={20} />
                      ) : (
                        <span className="text-yellow-600">{feature.premium}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Frequently Asked <span className="text-[#1CA7A6]">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm"
              >
                <div className="flex gap-4 items-start">
                  <HelpCircle className="text-[#1CA7A6] shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-bold text-[#1E1E1E] mb-2">{faq.q}</h4>
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1CA7A6]/5 to-[#158584]/5 z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl border-gray-100 bg-white shadow-xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Still Have <span className="text-[#1CA7A6]">Questions?</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Our team is ready to help you choose the perfect plan for your fitness goals.
            </p>
            <Link
              to="/contact"
              className="btn-primary group inline-flex"
            >
              Contact Support
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
