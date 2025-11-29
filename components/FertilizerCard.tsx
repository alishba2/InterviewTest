import React from 'react';
import Link from 'next/link';

interface FertilizerCardProps {
     id: string | number;
     title: string;
     price: string;
     image: string;
}

const FertilizerCard: React.FC<FertilizerCardProps> = ({ id, title, price, image }) => {
     return (
          <div className="flex flex-col items-center group">
               {/* Image Container */}
               <div className="relative w-full aspect-square overflow-hidden mb-2">
                    <Link href={`/products/${id}`}>
                         <img
                              src={image}
                              alt={title}
                              className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                         />
                    </Link>
               </div>

               {/* Title with Red Background */}
               <div className="bg-[#ff4d4d] w-full py-1 px-2 mb-1">
                    <h3 className="text-white text-center text-xs md:text-sm font-bold truncate">
                         {title}
                    </h3>
               </div>

               {/* Price */}
               <div className="text-center">
                    <span className="text-black font-bold text-sm md:text-base">
                         {price}
                    </span>
               </div>
          </div>
     );
};

export default FertilizerCard;
