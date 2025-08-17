import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-amber-400/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">Mr.Chappa</h3>
            <p className="text-gray-300 mb-4">
              Crafting extraordinary flavors with passion and dedication. 
              Your satisfaction is our priority.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Menu', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-gray-300 hover:text-amber-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-bold text-white mb-4">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-end space-x-2">
                <Phone size={16} className="text-amber-400" />
                <span className="text-gray-300">(555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center md:justify-end space-x-2">
                <Mail size={16} className="text-amber-400" />
                <span className="text-gray-300">info@mrchappa.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-400/20 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Mr.Chappa. All rights reserved. Made with ❤️ for food lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;