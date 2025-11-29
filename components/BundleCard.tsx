import React from 'react';
import Link from 'next/link';

interface BundleCardProps {
     id: string | number;
     title: string;
     price: string;
     image: string;
}

const BundleCard: React.FC<BundleCardProps> = ({ id, title, price, image }) => {
     return (
          <div className="group relative overflow-hidden h-[300px] w-full cursor-pointer">
               <Link href={`/products/${id}`} className="block w-full h-full">
                    {/* Background Image */}
                    <div
                         className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                         style={{ backgroundImage: `url(${image})` }}
                    />

                    {/* Overlay Content */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

                    <div className="absolute bottom-6 left-6 right-6 text-white">

                         <h3 className="text-xl font-bold mb-4 drop-shadow-md">
                              {title}
                         </h3>

                         <button className="bg-black text-white px-6 py-2 text-sm font-bold uppercase tracking-wide hover:bg-gray-100 hover:text-black transition-colors">
                              Shop Now
                         </button>
                    </div>
               </Link>
          </div>
     );
};

export default BundleCard;
