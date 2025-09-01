import React, { useState } from 'react';
import { Menu, X, User, Search, ShoppingBag } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between gap-6">
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="p-2 -ml-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>

          {/* Logo */}
          <img src="https://res.cloudinary.com/dhtdkkae1/image/upload/v1756617109/New_Zealand_Honey_Co._css8zo.png"  alt="" className='h-15'/>

          {/* Mobile Actions */}
          <div className="flex items-center space-x-2">
            <button className="p-2" aria-label="User account">
              <User className="w-6 h-6 text-gray-700" />
            </button>
            <button className="p-2" aria-label="Search">
              <Search className="w-6 h-6 text-gray-700" />
            </button>
            <button className="p-2 relative" aria-label="Shopping cart">
              <ShoppingBag className="w-6 h-6 text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 z-50">
            <div className="px-4 py-6 space-y-4">
              <button className="w-full text-left py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg border border-gray-200">
                WHICH MANUKA IS FOR ME?
              </button>
              <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg">
                Shop
              </a>
              <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg">
                Explore
              </a>
              <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg">
                About
              </a>
              <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg">
                Rewards
              </a>
              <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-50 rounded-lg">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Header */}
      <div className="fixed top-0 left-0 right-0 z-50 hidden lg:block bg-white border-b border-gray-200">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-25">
            {/* Left Section - CTA Button */}
            <div className="flex-1 flex justify-start">
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
                WHICH MANUKA IS FOR ME?
              </button>
            </div>
 
            {/* Center Section - Navigation */}
            <div className="flex-1 flex items-center justify-center space-x-15 py-4">
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                Shop
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                Explore
              </a>
              
              {/* Logo */}
             <img src="https://res.cloudinary.com/dhtdkkae1/image/upload/v1756617109/New_Zealand_Honey_Co._css8zo.png"  alt="" className='h-15'/>
              
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                About
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                Rewards
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                Contact
              </a>
            </div>
 
            {/* Right Section - User Actions */}
            <div className="flex-1 flex items-center justify-end space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="User account">
                <User className="w-6 h-6 text-gray-700" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="Search">
                <Search className="w-6 h-6 text-gray-700" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full relative" aria-label="Shopping cart">
                <ShoppingBag className="w-6 h-6 text-gray-700" />
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;