import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import logoImage from '../assets/logo.jpeg'; 


const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div> */}
              <div className="mb-4">
               <img src={logoImage} alt="Educorex Logo" className="h-10 w-auto object-contain" />
              </div>

            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              A progressive, women-founded training platform committed to fostering academic excellence, 
              technical expertise, professional readiness, and emotional well-being.
            </p>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-purple-400" />
                <span>9870261710</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-purple-400" />
                <span>Educorax@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-purple-400 transition-colors">Home</a></li>
              <li><a href="/programs" className="text-gray-300 hover:text-purple-400 transition-colors">Programs</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-purple-400 transition-colors">About</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-purple-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Top Programs</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Python Programming</span></li>
              <li><span className="text-gray-300">Data Science</span></li>
              <li><span className="text-gray-300">Business Communication</span></li>
              <li><span className="text-gray-300">HR Analytics</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 EducoraX. All rights reserved. Empowering learners for a better tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;