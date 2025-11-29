import React from 'react';
import Link from 'next/link';

interface TopSellingCardProps {
     id: string | number;
     title: string;
     price: string;
     originalPrice?: string;
     image: string;
     hoverImage?: string;
     isSale?: boolean;
}

const TopSellingCard: React.FC<TopSellingCardProps> = ({ id, title, price, originalPrice, image, hoverImage, isSale }) => {
     // Construct the product ID for the link. If it's a number, prefix it or just use it.
     // For this demo, we'll assume the IDs passed in match the mock data IDs or we'll map them.
     // Since we have specific mock data in products.ts, let's try to map or just use the ID.
     // For simplicity in this replica, we'll just pass the ID directly.

     return (
          <div className="group flex flex-col bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 p-3">
               {/* Image Container */}
               <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-50">
                    {isSale && (
                         <span className="absolute top-2 left-2 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 z-10">
                              Sale
                         </span>
                    )}

                    <Link href={`/products/${id}`} className="block w-full h-full relative">
                         <img
                              src={image}
                              alt={title}
                              className={`w-full h-full object-cover object-center cursor-pointer transition-opacity duration-500 ease-in-out ${hoverImage ? 'group-hover:opacity-0' : ''}`}
                         />
                         {hoverImage && (
                              <img
                                   src={hoverImage}
                                   alt={title}
                                   className="absolute inset-0 w-full h-full object-cover object-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                              />
                         )}
                    </Link>
               </div>

               {/* Content */}
               <div className=" py-2 flex flex-col flex-1">
                    <Link href={`/products/${id}`} className="block">
                         <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[2.5em] hover:text-gray-600 transition-colors">
                              {title}
                         </h3>
                    </Link>

                    <div className="mt-auto">
                         <div className="flex flex-col text-sm">
                              {originalPrice && (
                                   <span className="text-gray-500 line-through text-xs mb-1">{originalPrice}</span>
                              )}
                              <span className="text-gray-900 font-medium">{price}</span>
                         </div>
                    </div>

                    {/* Hover Buttons - Expand on hover */}
                    <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-[60px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                         <div className="flex gap-2 pt-4">
                              <button className="flex-1 bg-white text-black border border-black py-2 text-xs font-bold  tracking-wide hover:bg-gray-100 whitespace-nowrap">
                                   Quick shop
                              </button>
                              <button className="flex-1 bg-black text-white border border-black py-2 text-xs font-medium  tracking-wide hover:bg-gray-800 whitespace-nowrap">
                                   Choose options
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default TopSellingCard;
