"use client";
import React, { useState, useEffect } from 'react';
import { Search, Phone, User, ShoppingBag, ChevronDown, Menu, X, MessageCircle } from 'lucide-react';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsNavOpen(false); // Reset nav state when returning to top
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    "Green Services",
    "Plant Bundles",
    "Indoor Plants",
    "Outdoor Plants",
    "Pots & Planters",
    "Fertilizer & Pesticides",
    "Seeds",
    "Hydroponics",
    "Garden Accessories",
    "Soil & Hardscape",
    "Plant Talk",
    "Cactus Garden",
    "Scented Garden",
    "Tropical Garden",
    "UAE Native Plants",
    "Zen Garden",
    "Feng Shui Outdoor Plants",
    "Flower Garden",
    "Deck and Doorstep Plants",
    "Hedging Plants"
  ];

  const navLinks = [
    { name: "Indoor Plants", hasDropdown: true },
    { name: "Outdoor Plants", hasDropdown: true },
    { name: "Soil & Stones", hasDropdown: true },
    { name: "Fertilizer & Pesticides", hasDropdown: true },
    { name: "Pots & Planters", hasDropdown: true },
    { name: "Seeds", hasDropdown: true },
    { name: "Hydroponics", hasDropdown: false },
    { name: "Garden Services", hasDropdown: false },
    { name: "Plant Talk", hasDropdown: false },
  ];

  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-greensouq-primary w-full transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-4 py-[10px] md:px-8 lg:px-16 flex flex-wrap justify-between md:flex-nowrap items-center gap-2 relative">
          {/* Left: Menu & Search (Mobile) */}
          <div className="flex items-center gap-2 w-auto">
            <button
              onClick={() => setIsNavOpen(!isNavOpen)}
              className={`p-1 hover:bg-black/5 rounded-md transition-colors ${isScrolled ? 'block' : 'block md:hidden'}`}
            >
              {isNavOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <button
              className="md:hidden p-1 hover:bg-black/5 rounded-md transition-colors"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={24} />
            </button>
            <div className="hidden md:flex items-center">
              <img
                src="https://greensouq.ae/cdn/shop/files/imgi_4_Header-logo_908x209.png?v=1755768504"
                alt="GreenSouq"
                className="h-[2.5rem] object-contain"
              />
            </div>
          </div>

          {/* Mobile Centered Logo */}
          <div className="md:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              src="https://greensouq.ae/cdn/shop/files/imgi_4_Header-logo_908x209.png?v=1755768504"
              alt="GreenSouq"
              className="h-[3rem] object-contain pb-3"
            />
          </div>

          {/* Search Bar */}
          <div className={`flex-1 max-w-[40rem] w-full relative transition-all duration-300 ${isSearchOpen ? 'flex order-last mt-3 md:mt-0' : 'hidden md:flex'}`}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="h-10 px-4 bg-gray-100 border-r border-gray-300 flex items-center gap-2 text-sm text-gray-600 hover:bg-gray-200 transition-colors whitespace-nowrap rounded-l-md"
            >
              All categories
              <ChevronDown size={14} />
            </button>

            <input
              type="text"
              placeholder="What are you looking for?"
              className="flex-1 h-10 px-4 bg-white border-none outline-none text-sm"
              onClick={() => setIsDropdownOpen(true)}
            />
            <button className="h-10 w-12 bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors rounded-r-md">
              <Search size={18} />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-0 mt-1 w-full bg-white shadow-lg rounded-md z-50 transition-all duration-300 ease-in-out origin-top ${isDropdownOpen
                ? 'max-h-[400px] opacity-100 translate-y-0 visible'
                : 'max-h-0 opacity-0 -translate-y-2 invisible'
                }`}
            >
              <div className="border border-gray-200 rounded-md max-h-[400px] overflow-y-auto">
                <div className="p-3 font-bold text-sm border-b border-gray-100">Secondary Menu</div>
                <ul className="py-2">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-greensouq-primary transition-colors">
                        {category}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 md:gap-6 text-sm font-medium">
            <div className="hidden md:flex items-center gap-2">
              <div className="p-1">
                <Phone size={20} className="text-black" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className='font-bold'>+971 58 512 1105</span>
                <span className="text-xs font-normal">info@greensouq.ae</span>
              </div>
            </div>

            <button className="flex items-center gap-2 hover:text-white transition-colors">
              <User size={24} />
              <span className="hidden md:inline">Login</span>
            </button>

            <button className="relative hover:text-white transition-colors">
              <ShoppingBag size={24} />
              {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span> */}
            </button>
          </div>

          {/* Mobile Contact Info (Bottom Line) */}
          <div className="w-full md:hidden border-t border-black/10 mt-2 pt-2 flex justify-center items-center gap-4 text-xs font-medium order-[10]">
            <div className="flex items-center gap-1">
              <MessageCircle size={14} />
              <span className="font-bold">+971 58 512 1105</span>
            </div>
            <span>info@greensouq.ae</span>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Sidebar */}
      <div className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${isNavOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsNavOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-[280px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isNavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4 border-b flex justify-between items-center bg-greensouq-primary">
            <span className="font-bold text-lg">Menu</span>
            <button onClick={() => setIsNavOpen(false)} className="p-1 hover:bg-black/5 rounded-md">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="flex flex-col px-4">
              {navLinks.map((link, index) => (
                <a key={index} href="#" className="flex items-center justify-between py-3 px-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md transition-colors border-b border-gray-50 last:border-0">
                  {link.name} {link.hasDropdown && <ChevronDown size={16} />}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Bar */}
      <div
        className={`hidden md:block bg-greensouq-primary w-full transition-all duration-500 ease-in-out overflow-hidden ${(!isScrolled || isNavOpen) ? 'max-h-[60px] opacity-100 border-t border-black/5' : 'max-h-0 opacity-0 border-t-0'
          }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 py-2 md:px-8 lg:px-16 overflow-x-auto">
          <nav className="flex items-center justify-center gap-6 text-sm font-medium whitespace-nowrap text-black/90">
            {navLinks.map((link, index) => (
              <a key={index} href="#" className="flex items-center gap-1 hover:text-white transition-colors">
                {link.name} {link.hasDropdown && <ChevronDown size={14} />}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
