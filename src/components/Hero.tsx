import { motion } from 'motion/react';
import { Play, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-gray-200 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#1CA7A6] animate-pulse"></span>
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                Premium Fitness Center in Chandigarh
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6 text-[#1E1E1E]">
              Transform Your <span className="text-[#1CA7A6]">Body.</span><br />
              Refresh Your <span className="text-[#1CA7A6]">Mind.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl font-light">
              Experience the ultimate fusion of high-intensity workouts and serene aquatic relaxation at Sector 29's most luxurious fitness destination.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/plans"
                className="btn-primary group"
              >
                Join Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                to="/pool"
                className="btn-secondary group"
              >
                Book Pool Slot
                <Play className="group-hover:scale-110 transition-transform text-[#1CA7A6]" size={20} fill="currentColor" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-end relative"
          >
            {/* Floating Glass Card */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-6 animate-float">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Member"
                    className="w-12 h-12 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-yellow-500 mb-1">
                  <Star fill="currentColor" size={18} />
                  <span className="font-bold text-[#1E1E1E]">4.8</span>
                </div>
                <p className="text-sm text-gray-500 font-medium">6000+ Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
