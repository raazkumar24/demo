import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, MessageCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you soon.');
  };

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
            Get In <span className="text-[#1CA7A6]">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Have questions about our memberships, facilities, or programs? Our team is here to help.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-[#F5F7FA] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left: Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-4">
                    <MapPin size={24} />
                  </div>
                  <h3 className="font-bold text-[#1E1E1E] mb-2 text-xl">Location</h3>
                  <p className="text-gray-600">Sector 29, Chandigarh, India 160030</p>
                </div>

                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-4">
                    <Phone size={24} />
                  </div>
                  <h3 className="font-bold text-[#1E1E1E] mb-2 text-xl">Phone</h3>
                  <p className="text-gray-600">+91 98765 43210</p>
                  <p className="text-gray-600">+91 87654 32109</p>
                </div>

                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-4">
                    <Mail size={24} />
                  </div>
                  <h3 className="font-bold text-[#1E1E1E] mb-2 text-xl">Email</h3>
                  <p className="text-gray-600">info@rfitness.com</p>
                  <p className="text-gray-600">support@rfitness.com</p>
                </div>

                <div className="glass-card p-6 rounded-2xl border-gray-100 bg-white shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#1CA7A6]/10 flex items-center justify-center text-[#1CA7A6] mb-4">
                    <Clock size={24} />
                  </div>
                  <h3 className="font-bold text-[#1E1E1E] mb-2 text-xl">Business Hours</h3>
                  <p className="text-gray-600">Mon-Fri: 05:00 AM - 11:00 PM</p>
                  <p className="text-gray-600">Sat-Sun: 06:00 AM - 10:00 PM</p>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="rounded-3xl overflow-hidden h-80 glass-card border-gray-200 shadow-md relative group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27440.697699104195!2d76.76214041083984!3d30.71587849999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed15e0622a57%3A0x63102c4f826620f3!2sSector%2029%2C%20Chandigarh!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="transition-transform duration-700 group-hover:scale-105"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none bg-white/10"></div>
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card p-8 md:p-10 rounded-3xl border border-gray-100 bg-white shadow-lg relative overflow-hidden h-full flex flex-col justify-center"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#1CA7A6]/5 rounded-full blur-3xl pointer-events-none"></div>

              <h3 className="text-2xl font-bold text-[#1E1E1E] mb-8 font-heading">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">First Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] focus:ring-1 focus:ring-[#1CA7A6] transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Last Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] focus:ring-1 focus:ring-[#1CA7A6] transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] focus:ring-1 focus:ring-[#1CA7A6] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Subject</label>
                  <select
                    required
                    defaultValue=""
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] focus:ring-1 focus:ring-[#1CA7A6] transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a subject</option>
                    <option value="membership">Membership Inquiry</option>
                    <option value="pool">Pool Booking</option>
                    <option value="personal-training">Personal Training</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-[#1E1E1E] focus:outline-none focus:border-[#1CA7A6] focus:ring-1 focus:ring-[#1CA7A6] transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="submit"
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-bold text-lg hover:bg-[#25D366]/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    WhatsApp
                    <MessageCircle size={20} />
                  </a>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
