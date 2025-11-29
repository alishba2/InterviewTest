'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProductById } from '@/data/products';
import { Minus, Plus, ShoppingCart, ChevronDown, ChevronUp } from 'lucide-react';

export default function ProductPage({ params }: { params: { id: string } }) {
     const product = getProductById(params.id);

     // State for interactivity
     const [selectedImage, setSelectedImage] = useState<string>('');
     const [quantity, setQuantity] = useState(1);
     const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

     // Initialize state when product is loaded
     useEffect(() => {
          if (product) {
               setSelectedImage(product.image);
          }
     }, [product]);

     if (!product) {
          return <div>Product not found</div>;
     }

     const images = (product as any).images || [product.image];
     const sizes = (product as any).sizes || [];
     const pots = (product as any).pots || [];

     return (
          <main className="min-h-screen  mx-auto bg-white flex flex-col pt-[95px]">
               <Header />

               <div className="w-full max-w-7xl mx-auto p-4 md:p-8 pt-8">
                    {/* Breadcrumbs */}
                    <div className="text-sm text-gray-500 mb-8">
                         <span>Home</span>
                         <span className="mx-2">›</span>
                         <span className="text-gray-900">{product.title}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
                         {/* Left Column - Images */}
                         <div className="md:col-span-7 flex flex-col-reverse md:flex-row gap-4">
                              {/* Thumbnails - Vertical on desktop, horizontal on mobile */}
                              {images.length > 1 && (
                                   <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible scrollbar-hide">
                                        {images.map((img: string, index: number) => (
                                             <button
                                                  key={index}
                                                  onClick={() => setSelectedImage(img)}
                                                  className={`relative w-20 h-20 md:w-24 md:h-24 shrink-0 border ${selectedImage === img ? 'border-black' : 'border-transparent'} hover:border-gray-300 transition-colors`}
                                             >
                                                  <img
                                                       src={img}
                                                       alt={`${product.title} view ${index + 1}`}
                                                       className="w-full h-full object-cover"
                                                  />
                                             </button>
                                        ))}
                                        <button className="w-full flex items-center justify-center py-2">
                                             <ChevronDown className="text-gray-400" />
                                        </button>
                                   </div>
                              )}

                              {/* Main Image */}
                              <div className="flex-1 bg-gray-50 relative h-[500px] ">
                                   <img
                                        src={selectedImage || product.image}
                                        alt={product.title}
                                        className="w-full h-full object-cover"
                                   />
                                   <button className="absolute bottom-4 right-4 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-gray-50 flex items-center gap-2">
                                        <span className="text-lg">🔍</span> Click to expand
                                   </button>
                              </div>
                         </div>

                         {/* Right Column - Details */}
                         <div className="md:col-span-5 flex flex-col">
                              <h1 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4 leading-tight">
                                   {product.title}
                              </h1>

                              <div className="flex items-center gap-3 mb-8">
                                   {(product as any).originalPrice && (
                                        <span className="text-gray-500 line-through text-lg">{(product as any).originalPrice}</span>
                                   )}
                                   <span className="text-xl font-medium text-gray-900">{product.price}</span>
                              </div>

                              {/* Options */}
                              <div className="space-y-4 mb-8">
                                   {sizes.length > 0 && (
                                        <div className="space-y-2">
                                             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Select Height</label>
                                             <div className="relative">
                                                  <select className="w-full appearance-none border border-black bg-white px-4 py-3 text-sm focus:outline-none rounded-none">
                                                       {sizes.map((size: string, idx: number) => (
                                                            <option key={idx}>{size}</option>
                                                       ))}
                                                  </select>
                                                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                                             </div>
                                        </div>
                                   )}

                                   {pots.length > 0 && (
                                        <div className="space-y-2">
                                             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Select Pot</label>
                                             <div className="relative">
                                                  <select className="w-full appearance-none border border-black bg-white px-4 py-3 text-sm focus:outline-none rounded-none">
                                                       {pots.map((pot: string, idx: number) => (
                                                            <option key={idx}>{pot}</option>
                                                       ))}
                                                  </select>
                                                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                                             </div>
                                        </div>
                                   )}
                              </div>

                              {/* Quantity */}
                              <div className="mb-6">
                                   <label className="block text-xs font-bold text-gray-900 mb-2 uppercase">Quantity</label>
                                   <div className="flex items-center border border-black w-32 h-12">
                                        <button
                                             onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                             className="w-10 h-full flex items-center justify-center hover:bg-gray-100"
                                        >
                                             <Minus size={16} />
                                        </button>
                                        <input
                                             type="text"
                                             value={quantity}
                                             readOnly
                                             className="w-12 h-full text-center border-x border-black focus:outline-none font-medium"
                                        />
                                        <button
                                             onClick={() => setQuantity(quantity + 1)}
                                             className="w-10 h-full flex items-center justify-center hover:bg-gray-100"
                                        >
                                             <Plus size={16} />
                                        </button>
                                   </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 mb-8">
                                   <button className="w-full bg-white border border-black text-black py-4 font-bold uppercase hover:bg-gray-50 transition-colors text-sm tracking-widest">
                                        Add to cart
                                   </button>
                                   <button className="w-full bg-black text-white border border-black py-4 font-bold uppercase hover:bg-gray-800 transition-colors text-sm tracking-widest">
                                        Buy it now
                                   </button>
                              </div>

                              <div className="bg-[#F4F4F4] p-4 mb-8 text-sm text-gray-600 flex items-start gap-3">
                                   <ShoppingCart size={20} className="mt-0.5 shrink-0" />
                                   <div>
                                        <p className="font-bold text-gray-900 mb-1">Free returns on all eligible orders</p>
                                        <p className="text-xs leading-relaxed">You have 7 days to request a return. All sale items are final sale.</p>
                                   </div>
                              </div>

                              <div className="mb-8">
                                   <h2 className="text-2xl font-medium mb-4">{product.title.split(',')[0]}</h2>
                                   <p className="text-sm font-bold mb-4">{product.title}</p>
                                   <div className="prose prose-sm max-w-none text-gray-600 whitespace-pre-line">
                                        {product.description || 'No description available.'}
                                   </div>
                              </div>

                              <div className="space-y-4 pt-8 border-t border-gray-200">
                                   <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                        <span className="text-green-600">🌿</span> Why these Plants Are Great for Offices
                                   </h3>
                                   <div className="text-sm text-gray-600 space-y-3">
                                        <p><span className="font-medium text-gray-900">Low Maintenance:</span> Succulents and other indoor plants need very little care.</p>
                                        <p><span className="font-medium text-gray-900">Stress Relief:</span> Being around plants can help you feel calmer and more relaxed.</p>
                                        <p><span className="font-medium text-gray-900">Mental Health Boost:</span> Studies show plants can help with anxiety, depression, and even recovery from illness.</p>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>

               <Footer />
          </main>
     );
}
