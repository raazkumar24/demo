import Hero from '../components/Hero';
import About from '../components/About';
import Membership from '../components/Membership';
import Testimonials from '../components/Testimonials';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-0">
      <Hero />
      <About />
      <Membership />
      <Testimonials />
      
      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1CA7A6]/5 to-[#158584]/5 z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl border-gray-100 bg-white shadow-xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]">
              Ready to Start Your <span className="text-[#1CA7A6]">Journey?</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Join R Fitness today and get access to premium equipment, expert trainers, and our luxurious swimming pool.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/plans"
                className="btn-primary group"
              >
                View Memberships
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
