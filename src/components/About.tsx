import { motion } from 'motion/react';
import { CheckCircle2, Droplets, Dumbbell, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const highlights = [
    { icon: Droplets, title: 'Clean & Hygienic Pool', desc: 'Ozone-treated water, temperature controlled.' },
    { icon: ShieldCheck, title: 'Certified Trainers', desc: 'Expert guidance for your fitness journey.' },
    { icon: Dumbbell, title: 'Modern Equipment', desc: 'State-of-the-art machines and free weights.' },
    { icon: CheckCircle2, title: 'Affordable Membership', desc: 'Premium experience without the premium price tag.' },
  ];

  return (
    <section id="about" className="py-24 bg-[#F5F7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-4 p-4">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Workout"
                className="w-full h-full object-cover rounded-2xl col-span-2 row-span-1 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?q=80&w=1974&auto=format&fit=crop"
                alt="Swimming Pool"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 delay-100"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
                alt="Fitness Equipment"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 delay-200"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F5F7FA] via-transparent to-transparent opacity-60"></div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Elevate Your <span className="text-[#1CA7A6]">Fitness Journey</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Located in the heart of Sector 29, Chandigarh, R Fitness is more than just a gym. It's a sanctuary where modern fitness meets aquatic tranquility. We provide a premium environment designed to help you achieve your goals, whether you're lifting heavy or swimming laps.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center shrink-0 text-[#1CA7A6]">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E1E1E] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#1CA7A6] font-semibold hover:text-[#158584] transition-colors group"
              >
                Discover More About Us
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
