import React from 'react';
import { Star, Eye, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
}

export default function ProductCard({ product, onOpenDetails, onAddToCart }: ProductCardProps) {
  // Format Ukrainian Hryvnia nicely
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', minimumFractionDigits: 0 }).format(price);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default to first color option
    const defaultColor = product.colorOptions[0] || 'Стандарт';
    onAddToCart(product, defaultColor);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onOpenDetails(product)}
      className="group bg-white rounded-3xl border border-[#E5E3DF] overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-[#C5A059]/30 flex flex-col justify-between"
    >
      {/* Thumbnail Image Container */}
      <div className="relative aspect-[4/3] w-full bg-[#F3F2EF] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        {/* Designer Tag & Quick Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="bg-[#1A1A1B]/80 backdrop-blur-md text-[10px] font-mono tracking-widest text-[#F9F8F6] px-2 py-0.5 rounded-md uppercase">
            {product.designer.split(' ')[0]}
          </span>
          {!product.availability && (
            <span className="bg-[#DF5A5A] text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md">
              Под заказ
            </span>
          )}
        </div>

        {/* Action Overlay */}
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            id={`view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="p-2.5 rounded-full bg-white text-[#1A1A1B] hover:bg-[#1A1A1B] hover:text-[#F9F8F6] shadow-md transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
            title="Посмотреть подробнее"
          >
            <Eye className="w-4 h-4" />
          </button>
          
          {product.availability && (
            <button
              id={`quick-add-${product.id}`}
              onClick={handleQuickAdd}
              className="p-2.5 rounded-full bg-white text-[#1A1A1B] hover:bg-[#C5A059] hover:text-white shadow-md transition-all duration-300 transform translate-y-2 delay-75 group-hover:translate-y-0"
              title="Добавить в корзину"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Header Specs */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-mono font-medium tracking-widest text-[#C5A059] uppercase">
              {product.material.split(',')[0]}
            </span>
            <div className="flex items-center gap-0.5 text-[#F59E0B]">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-xs font-mono font-bold">{product.rating}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif text-[17px] leading-snug text-[#1A1A1B] line-clamp-1 mb-1 transition-colors group-hover:text-[#C5A059]">
            {product.name}
          </h3>
          
          <p className="text-xs text-[#6B6B6B] leading-relaxed line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>

        {/* Footer info: price and selection CTA */}
        <div className="flex items-center justify-between border-t border-[#E5E3DF] pt-3 mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-[#6B6B6B]/60 uppercase font-mono tracking-wider">Цена</span>
            <span className="text-[15px] font-mono font-semibold text-[#1A1A1B]">
              {formatPrice(product.price)}
            </span>
          </div>
          <span className="text-xs font-medium text-[#C5A059] group-hover:underline transition-all">
            Подробнее &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
