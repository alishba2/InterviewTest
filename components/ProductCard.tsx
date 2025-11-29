import React from 'react';

interface ProductCardProps {
     image: string;
     title: string;
     subtitle?: string;
     price: string;
     label?: string;
     labelColor?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, title, subtitle, price, label, labelColor = 'bg-red-500' }) => {
     return (
          <div className="group relative flex flex-col items-center bg-white overflow-hidden">
               {/* Image Container */}
               <div className="relative w-full aspect-square flex items-center justify-center p-4 bg-gray-50">
                    {/* Placeholder for image if not provided or error */}
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                         {image ? (
                              <img src={image} alt={title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                         ) : (
                              <span>No Image</span>
                         )}
                    </div>
               </div>

               {/* Content */}
               <div className="w-full p-4 flex flex-col items-center text-center z-10 bg-white">
                    {/* Label */}
                    {label && (
                         <div className={`mb-2 px-3 py-1 text-white text-xs font-bold uppercase tracking-wide ${labelColor}`}>
                              {label}
                         </div>
                    )}

                    {/* Title */}
                    <h3 className="text-sm font-bold text-gray-800 leading-tight mb-1">
                         {title}
                    </h3>

                    {/* Subtitle */}
                    {subtitle && (
                         <p className="text-xs text-gray-500 mb-2">{subtitle}</p>
                    )}

                    {/* Price */}
                    <div className="text-sm font-bold text-gray-900">
                         {price}
                    </div>
               </div>
          </div>
     );
};

export default ProductCard;
