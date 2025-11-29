import React from 'react';

interface CategoryCardProps {
     title: string;
     image: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, image }) => {
     return (
          <div className="flex flex-col items-center gap-4 group cursor-pointer">
               <div className="w-full aspect-square rounded-full overflow-hidden border-4 border-transparent transition-all duration-300">
                    <img
                         src={image}
                         alt={title}
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
               </div>
               <h3 className="text-center font-bold text-gray-800 text-sm md:text-base  transition-colors">
                    {title}
               </h3>
          </div>
     );
};

export default CategoryCard;
