import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Globe, Facebook, Menu, X } from 'lucide-react';
import { restaurantData } from '../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLanguage = () => setIsLanguageOpen(!isLanguageOpen);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show header when at the very top (0-50px)
      if (currentScrollY < 50) {
        setIsVisible(true);
      } 
      // Hide header when scrolling down
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMenuOpen(false); // Close mobile menu when hiding
        setIsLanguageOpen(false); // Close language dropdown when hiding
      }
      // Show header when scrolling up
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm transition-transform duration-300 ease-in-out ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <h1 className="text-2xl font-light tracking-widest uppercase text-white">BIG MAMMA</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {restaurantData.navigation.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-white/90 hover:text-white transition-colors duration-200 font-light tracking-wide uppercase text-sm"
              >
                {item.text}
              </a>
            ))}
          </nav>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-3">
            {/* Social Icons */}
            <div className="hidden lg:flex items-center space-x-2">
              <a
                href={restaurantData.socialLinks[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200 text-white"
              >
                <Facebook size={20} />
              </a>
            </div>

            {/* Action Buttons */}
            <Button
              variant="outline"
              className="hidden md:inline-flex border-white/70 text-white/90 hover:bg-white/20 hover:text-white hover:border-white transition-all duration-200 font-light tracking-wide uppercase text-sm"
            >
              KONTAKT
            </Button>
            
            <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 hover:border-white/50 transition-colors duration-200 font-light tracking-wide uppercase text-sm">
              RESERVIEREN
            </Button>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 p-2 hover:bg-white/20 rounded transition-colors duration-200 text-white"
              >
                <Globe size={20} />
                <span className="text-sm font-light tracking-wide uppercase">DE</span>
              </button>
              
              {isLanguageOpen && (
                <div className="absolute right-0 top-12 bg-black/80 backdrop-blur-sm border border-white/20 rounded-lg shadow-lg py-2 min-w-[120px] z-10">
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition-colors duration-200 text-white font-light tracking-wide uppercase text-sm">English</button>
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition-colors duration-200 text-white font-light tracking-wide uppercase text-sm">Français</button>
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition-colors duration-200 text-white font-light tracking-wide uppercase text-sm">Español</button>
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition-colors duration-200 text-white font-light tracking-wide uppercase text-sm">Italiano</button>
                  <button className="w-full text-left px-4 py-2 hover:bg-white/20 transition-colors duration-200 text-white font-light tracking-wide uppercase text-sm bg-white/10">Deutsch</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/20 pt-4 bg-black/80 backdrop-blur-sm rounded-lg mx-4">
            <nav className="flex flex-col space-y-4 p-4">
              {restaurantData.navigation.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-white/90 hover:text-white transition-colors duration-200 font-light tracking-wide uppercase text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.text}
                </a>
              ))}
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-white/70 text-white/90 hover:bg-white/20 hover:text-white hover:border-white transition-all duration-200 font-light tracking-wide uppercase text-sm"
                >
                  KONTAKT
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;