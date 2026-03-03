import { motion } from 'motion/react';
import { Dumbbell, Users, Activity, HeartPulse, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProgramsPage() {
  const programs = [
    {
      icon: Dumbbell,
      title: 'Strength & Conditioning',
      desc: 'Build muscle, increase power, and improve overall athletic performance with our specialized strength programs.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: HeartPulse,
      title: 'Cardio & Endurance',
      desc: 'Boost your stamina and cardiovascular health with high-intensity interval training (HIIT) and endurance circuits.',
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1974&auto=format&fit=crop'
    },
    {
      icon: Users,
      title: 'Group Fitness Classes',
      desc: 'Join our energetic group sessions including Zumba, Spinning, and Aerobics led by certified instructors.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop'
    },
    {
      icon: Activity,
      title: 'Yoga & Flexibility',
      desc: 'Enhance your mobility, reduce stress, and find inner peace with our guided yoga and pilates sessions.',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop'
    }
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
            Fitness <span className="text-[#1CA7A6]">Programs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Tailored workout routines and group classes designed to push your limits and achieve your specific goals.
          </motion.p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-24 bg-[#F5F7FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative rounded-3xl overflow-hidden glass-card border-gray-100 bg-white shadow-md"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="w-12 h-12 rounded-xl bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-6">
                    <program.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1E1E1E] mb-3 font-heading">{program.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{program.desc}</p>
                  <Link
                    to="/plans"
                    className="inline-flex items-center gap-2 text-[#1CA7A6] font-semibold hover:text-[#158584] transition-colors"
                  >
                    Join Program
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Training */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]">
                Personal <span className="text-[#1CA7A6]">Training</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Accelerate your progress with one-on-one coaching. Our certified personal trainers create customized workout and nutrition plans tailored specifically to your body type, fitness level, and goals.
              </p>
              <ul className="space-y-4 mb-10">
                {['Customized workout routines', 'Nutritional guidance & meal planning', 'Form correction & injury prevention', 'Continuous progress tracking'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600">
                    <div className="w-2 h-2 rounded-full bg-[#1CA7A6]"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/trainers"
                className="btn-primary group inline-flex"
              >
                Meet Our Trainers
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
                alt="Personal Training"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-heading mb-6 text-[#1E1E1E]"
          >
            Real <span className="text-[#1CA7A6]">Transformations</span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-16">
            Witness the incredible journeys of our members who committed to their goals.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: item * 0.1 }}
                className="glass-card p-6 rounded-3xl border-gray-100 bg-white shadow-sm"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-gray-100 relative">
                  {/* Placeholder for Before/After images */}
                  <div className="absolute inset-0 flex">
                    <div className="w-1/2 bg-gray-200 flex items-center justify-center text-gray-500 font-bold">BEFORE</div>
                    <div className="w-1/2 bg-gray-300 flex items-center justify-center text-gray-600 font-bold">AFTER</div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-[#1E1E1E] mb-2 font-heading">Member {item}</h4>
                <p className="text-[#1CA7A6] font-medium mb-4">Lost 15kg in 6 Months</p>
                <p className="text-gray-600 text-sm italic">"The personal training program completely changed my life. I've never felt stronger."</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
