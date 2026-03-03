import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Trainers() {
  const trainers = [
    {
      name: 'Rahul Sharma',
      specialty: 'Head Coach & Strength Training',
      image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Priya Verma',
      specialty: 'Yoga & Pilates Instructor',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Vikram Singh',
      specialty: 'Aquatic Fitness & Swimming Coach',
      image: 'https://images.unsplash.com/photo-1526506114869-c06671f20462?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
    },
    {
      name: 'Anjali Desai',
      specialty: 'Nutritionist & Dietitian',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
    },
  ];

  return (
    <section id="trainers" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]"
          >
            Meet Our <span className="text-[#1CA7A6]">Experts</span>
          </motion.h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Train with certified professionals dedicated to helping you achieve your fitness goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-3xl overflow-hidden glass-card border-gray-100"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-1 font-heading">{trainer.name}</h3>
                <p className="text-[#1CA7A6] text-sm font-medium mb-4">{trainer.specialty}</p>
                
                {/* Social Icons (Hover Reveal) */}
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <a href={trainer.socials.instagram} className="text-gray-300 hover:text-white transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href={trainer.socials.twitter} className="text-gray-300 hover:text-white transition-colors">
                    <Twitter size={20} />
                  </a>
                  <a href={trainer.socials.linkedin} className="text-gray-300 hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
