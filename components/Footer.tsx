"use client";
import React, { useState } from 'react';
import { Mail, Facebook, Instagram, Linkedin, Youtube, Twitter, ChevronDown } from 'lucide-react';

const FooterSection = ({ title, children }: { title: string, children: React.ReactNode }) => {
     const [isOpen, setIsOpen] = useState(false);

     return (
          <div className="border-b border-gray-200 md:border-none">
               <button
                    className="w-full py-4 md:py-0 flex justify-between items-center md:cursor-default md:block text-left"
                    onClick={() => setIsOpen(!isOpen)}
               >
                    <h3 className="text-lg font-medium text-gray-900 md:mb-6">{title}</h3>
                    <ChevronDown
                         size={20}
                         className={`transform transition-transform duration-200 md:hidden ${isOpen ? 'rotate-180' : ''}`}
                    />
               </button>
               <div
                    className={`overflow-hidden transition-all duration-300 md:max-h-none md:opacity-100 md:visible ${isOpen ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0 md:pb-0'
                         }`}
               >
                    {children}
               </div>
          </div>
     );
};

const Footer = () => {
     return (
          <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
               <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 md:gap-8 mb-8 md:mb-16">
                         {/* Follow us */}
                         <div className="space-y-6 py-6 md:py-0">
                              <h3 className="text-lg font-medium text-gray-900">Follow us</h3>
                              <div className="flex flex-wrap gap-3">
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <Mail size={16} />
                                   </a>
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <Facebook size={16} />
                                   </a>
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <Instagram size={16} />
                                   </a>
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <Linkedin size={16} />
                                   </a>
                                   {/* Pinterest SVG */}
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M20 12h2" /><path d="M2 12h2" /><path d="M19.07 4.93 17.66 6.34" /><path d="M4.93 19.07 6.34 17.66" /><path d="M19.07 19.07 17.66 17.66" /><path d="M4.93 4.93 6.34 6.34" /></svg>
                                   </a>
                                   {/* TikTok SVG */}
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                                   </a>
                                   {/* WhatsApp SVG */}
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
                                   </a>
                                   <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-black hover:text-white transition-colors">
                                        <Youtube size={16} />
                                   </a>
                              </div>
                         </div>

                         {/* Find It Fast */}
                         <FooterSection title="Find It Fast">
                              <ul className="space-y-3 text-sm text-gray-600">
                                   <li><a href="#" className="hover:text-black transition-colors">Latest Blogs</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">FAQ's</a></li>
                              </ul>
                         </FooterSection>

                         {/* Important Links */}
                         <FooterSection title="Important Links">
                              <ul className="space-y-3 text-sm text-gray-600">
                                   <li><a href="#" className="hover:text-black transition-colors">About us</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Contact us</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Shipping charges</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Terms and Conditions</a></li>
                              </ul>
                         </FooterSection>

                         {/* Hot Links */}
                         <FooterSection title="Hot Links">
                              <ul className="space-y-3 text-sm text-gray-600">
                                   <li><a href="#" className="hover:text-black transition-colors">My Account</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Checkout</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Your Cart</a></li>
                                   <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
                              </ul>
                         </FooterSection>

                         {/* Contact Info */}
                         <div className="space-y-6 py-6 md:py-0">
                              <h3 className="text-lg font-medium text-gray-900">Contact Info</h3>
                              <div className="space-y-3 text-sm text-gray-600">
                                   <p>Mobile: +971 58 512 1105</p>
                                   <p>Email: info@greensouq.ae</p>
                              </div>
                         </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
                         <p className="text-sm text-gray-500 mb-4 md:mb-0">
                              Copyright © 2025 Greensouq. <br className="md:hidden" /> Powered by Shopify
                         </p>

                    </div>
               </div>
          </footer>
     );
};

export default Footer;
