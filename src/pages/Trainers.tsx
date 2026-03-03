import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin, Award, CheckCircle2 } from 'lucide-react';

export default function TrainersPage() {
  const trainers = [
    {
      name: 'Rahul Sharma',
      specialty: 'Head Coach & Strength Training',
      image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'With over 10 years of experience in competitive bodybuilding and strength conditioning, Rahul leads our training team with passion and expertise.',
      certifications: ['ACE Certified Personal Trainer', 'CrossFit Level 2', 'Precision Nutrition Level 1']
    },
    {
      name: 'Priya Verma',
      specialty: 'Yoga & Pilates Instructor',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'Priya specializes in holistic wellness, combining traditional yoga practices with modern mobility exercises to improve flexibility and mental clarity.',
      certifications: ['RYT 500 Yoga Alliance', 'STOTT PILATES Certified', 'Mindfulness Coach']
    },
    {
      name: 'Vikram Singh',
      specialty: 'Aquatic Fitness & Swimming Coach',
      image: 'https://images.unsplash.com/photo-1526506114869-c06671f20462?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'A former national-level swimmer, Vikram brings his competitive edge to our aquatic programs, offering both beginner lessons and advanced stroke correction.',
      certifications: ['ASCA Level 3 Coach', 'Red Cross Lifeguard Instructor', 'Water Aerobics Specialist']
    },
    {
      name: 'Anjali Desai',
      specialty: 'Nutritionist & Dietitian',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'Anjali believes that fitness starts in the kitchen. She creates sustainable, customized meal plans that complement your training and lifestyle.',
      certifications: ['Registered Dietitian (RD)', 'Sports Nutrition Specialist (ISSN)', 'Clinical Nutritionist']
    },
    {
      name: 'Karan Malhotra',
      specialty: 'HIIT & Functional Training',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'Karan\'s high-energy classes are designed to push your limits. He specializes in functional movements that improve everyday strength and agility.',
      certifications: ['NASM Certified Personal Trainer', 'TRX Suspension Training', 'Kettlebell Athletics Level 1']
    },
    {
      name: 'Neha Gupta',
      specialty: 'Zumba & Dance Fitness',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      socials: { instagram: '#', twitter: '#', linkedin: '#' },
      bio: 'Neha makes fitness fun. Her dynamic dance routines burn calories while you enjoy the rhythm, making workouts feel like a party.',
      certifications: ['Zumba Basic Level 1 & 2', 'AFAA Group Fitness Instructor', 'Dance Aerobics Certified']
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
            Meet Our <span className="text-[#1CA7A6]">Experts</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Train with certified professionals dedicated to helping you achieve your fitness goals safely and effectively.
          </motion.p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-24 bg-[#F5F7FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card rounded-3xl overflow-hidden border-gray-100 bg-white shadow-md flex flex-col sm:flex-row group"
              >
                <div className="sm:w-2/5 aspect-[3/4] sm:aspect-auto relative overflow-hidden shrink-0">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent sm:hidden opacity-80"></div>
                  
                  {/* Social Icons (Hover Reveal on Image) */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href={trainer.socials.instagram} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1E1E1E] hover:text-[#1CA7A6] transition-colors shadow-sm">
                      <Instagram size={18} />
                    </a>
                    <a href={trainer.socials.twitter} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1E1E1E] hover:text-[#1CA7A6] transition-colors shadow-sm">
                      <Twitter size={18} />
                    </a>
                    <a href={trainer.socials.linkedin} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1E1E1E] hover:text-[#1CA7A6] transition-colors shadow-sm">
                      <Linkedin size={18} />
                    </a>
                  </div>
                </div>

                <div className="p-8 sm:w-3/5 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-[#1E1E1E] mb-1 font-heading">{trainer.name}</h3>
                  <p className="text-[#1CA7A6] font-medium mb-4">{trainer.specialty}</p>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {trainer.bio}
                  </p>

                  <div>
                    <h4 className="flex items-center gap-2 text-[#1E1E1E] font-bold mb-3 text-sm uppercase tracking-wider">
                      <Award size={16} className="text-[#1CA7A6]" />
                      Certifications
                    </h4>
                    <ul className="space-y-2">
                      {trainer.certifications.map((cert, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                          <CheckCircle2 size={14} className="text-[#1CA7A6] shrink-0 mt-1" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
