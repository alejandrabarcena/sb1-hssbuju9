import React, { useState } from 'react';
import { Menu, X, Instagram, Twitter, Youtube } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-stone-100 border-b border-stone-300 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <span className="text-lg sm:text-xl font-bold font-typewriter text-stone-900">
              CLANCY
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a 
              href="#inicio" 
              className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter text-sm lg:text-base"
            >
              Inicio
            </a>
            <a 
              href="#memories" 
              className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter text-sm lg:text-base"
            >
              Memories
            </a>
            <a 
              href="#journaling" 
              className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter text-sm lg:text-base"
            >
              Journaling
            </a>
            <a 
              href="#blog" 
              className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter text-sm lg:text-base"
            >
              Blog
            </a>
            
            {/* Social Icons */}
            <div className="flex items-center space-x-3 ml-4 lg:ml-6">
              <a 
                href="#" 
                className="text-stone-600 hover:text-pink-500 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 lg:w-5 lg:h-5" />
              </a>
              <a 
                href="#" 
                className="text-stone-600 hover:text-blue-500 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 lg:w-5 lg:h-5" />
              </a>
              <a 
                href="#" 
                className="text-stone-600 hover:text-red-500 transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4 lg:w-5 lg:h-5" />
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-stone-700 hover:text-stone-900 hover:bg-stone-200 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-3 border-t border-stone-200">
            <div className="flex flex-col space-y-3">
              <a 
                href="#inicio" 
                className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter py-2 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </a>
              <a 
                href="#memories" 
                className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter py-2 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Memories
              </a>
              <a 
                href="#journaling" 
                className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter py-2 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Journaling
              </a>
              <a 
                href="#blog" 
                className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-medium font-typewriter py-2 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </a>
              
              {/* Mobile Social Icons */}
              <div className="flex items-center space-x-4 pt-3 px-2">
                <a 
                  href="#" 
                  className="text-stone-600 hover:text-pink-500 transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="text-stone-600 hover:text-blue-500 transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="text-stone-600 hover:text-red-500 transition-colors duration-200"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;