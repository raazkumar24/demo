import { motion } from 'motion/react';
import { CheckCircle2, Droplets, Dumbbell, ShieldCheck, Target, Heart, Users, Activity } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    { icon: Droplets, title: 'Clean & Hygienic Pool', desc: 'Ozone-treated water, temperature controlled.' },
    { icon: ShieldCheck, title: 'Certified Trainers', desc: 'Expert guidance for your fitness journey.' },
    { icon: Dumbbell, title: 'Modern Equipment', desc: 'State-of-the-art machines and free weights.' },
    { icon: CheckCircle2, title: 'Affordable Membership', desc: 'Premium experience without the premium price tag.' },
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
            About <span className="text-[#1CA7A6]">R Fitness</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            More than just a gym. We are a community dedicated to transforming lives through fitness, wellness, and aquatic therapy.
          </motion.p>
        </div>
      </section>

      {/* Full Story */}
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
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Facility"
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
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">Our <span className="text-[#1CA7A6]">Story</span></h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 2015, R Fitness began with a simple vision: to create a premium fitness destination in Chandigarh that combines world-class gym facilities with a luxurious swimming experience.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Over the years, we have grown into Sector 29's most trusted fitness center, helping thousands of members achieve their health goals. Our commitment to hygiene, quality equipment, and expert training remains unwavering.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-3xl border-gray-100 bg-white shadow-md"
            >
              <Target className="text-[#1CA7A6] mb-6" size={48} />
              <h3 className="text-2xl font-bold font-heading mb-4 text-[#1E1E1E]">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower individuals to lead healthier, happier lives by providing state-of-the-art fitness facilities, expert guidance, and a supportive community environment that inspires continuous growth.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-10 rounded-3xl border-gray-100 bg-white shadow-md"
            >
              <Heart className="text-[#1CA7A6] mb-6" size={48} />
              <h3 className="text-2xl font-bold font-heading mb-4 text-[#1E1E1E]">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the premier fitness and wellness destination in the region, recognized for our innovative approach to health, exceptional customer service, and commitment to holistic well-being.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facility Details & Standards */}
      <section className="py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Why <span className="text-[#1CA7A6]">Choose Us</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We maintain the highest standards of quality, safety, and hygiene across all our facilities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: 'Premium Equipment', desc: 'Imported biomechanically correct machines for optimal results.' },
              { icon: ShieldCheck, title: 'Strict Hygiene', desc: 'Hourly sanitization and hospital-grade air filtration.' },
              { icon: Users, title: 'Expert Staff', desc: 'Internationally certified trainers and nutritionists.' },
              { icon: Droplets, title: 'Ozone Pool', desc: 'Chemical-free, skin-friendly ozone treated swimming pool.' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl border-gray-100 text-center hover:border-[#1CA7A6]/30 transition-colors bg-white shadow-sm"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-6">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1E1E1E] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
