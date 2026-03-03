import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-[#1CA7A6] flex items-center justify-center text-white">
                <Dumbbell size={24} />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-[#1E1E1E]">
                R <span className="text-[#1CA7A6]">FITNESS</span>
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Transforming lives through fitness and aquatic wellness. Premium facilities, expert trainers, and a community that inspires.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#1CA7A6] hover:border-[#1CA7A6] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#1CA7A6] hover:border-[#1CA7A6] transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#1CA7A6] hover:border-[#1CA7A6] transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#1CA7A6] hover:border-[#1CA7A6] transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#1E1E1E] font-bold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Membership Plans', path: '/plans' },
                { name: 'Pool Booking', path: '/pool' },
                { name: 'Our Trainers', path: '/trainers' },
                { name: 'Gallery', path: '/gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-600 hover:text-[#1CA7A6] transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#1E1E1E] font-bold mb-6 font-heading">Services</h4>
            <ul className="space-y-4">
              {['Personal Training', 'Group Classes', 'Swimming Lessons', 'Nutrition Counseling', 'Steam & Sauna', 'Physiotherapy'].map((service) => (
                <li key={service}>
                  <Link to="/programs" className="text-gray-600 hover:text-[#1CA7A6] transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-[#1E1E1E] font-bold mb-6 font-heading">Opening Hours</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span>Monday - Friday</span>
                <span className="text-[#1E1E1E] font-medium">05:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span>Saturday</span>
                <span className="text-[#1E1E1E] font-medium">06:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span>Sunday</span>
                <span className="text-[#1E1E1E] font-medium">07:00 AM - 08:00 PM</span>
              </li>
              <li className="flex justify-between pt-2">
                <span>Pool Timings</span>
                <span className="text-[#1CA7A6] font-medium">06:00 AM - 09:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} R Fitness Gym & Swimming Pool. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-[#1CA7A6] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1CA7A6] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
