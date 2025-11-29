import React from 'react';

interface ProductGridProps {
     children: React.ReactNode;
}

const ProductGrid: React.FC<ProductGridProps> = ({ children }) => {
     return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200">
               {children}
          </div>
     );
};

export default ProductGrid;
