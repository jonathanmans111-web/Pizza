import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';
import { restaurantData } from '../data/mock';

const Footer = () => {

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        {/* Main Footer Content - Centered Layout */}
        <div className="text-center space-y-8">
          
          {/* Restaurant Info */}
          <div className="space-y-3">
            <h3 className="text-2xl font-light tracking-wider">{restaurantData.name}</h3>
            <p className="text-gray-300 text-lg">{restaurantData.address}</p>
            <p className="text-gray-400">Paris, France</p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {restaurantData.socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors duration-200"
                aria-label={social.platform}
              >
                {social.icon === 'instagram' && <Instagram size={20} />}
                {social.icon === 'linkedin' && <Linkedin size={20} />}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200 font-light tracking-wide">
                Impressum
              </a>
              <span className="text-gray-600 hidden md:inline">|</span>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200 font-light tracking-wide">
                Datenschutz
              </a>
              <span className="text-gray-600 hidden md:inline">|</span>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200 font-light tracking-wide">
                AGB
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center mt-4">
            <p className="text-gray-500 text-xs">
              © 2024 {restaurantData.name}. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;