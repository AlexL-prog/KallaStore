import React, { useState } from 'react';
import { ShoppingBag, Search, History, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';

interface HeaderProps {
  cartItemsCount: number;
  onOpenCart: () => void;
  onOpenHistory: () => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  cartItemsCount,
  onOpenCart,
  onOpenHistory,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-[#E5E3DF] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center gap-1.5 cursor-pointer" onClick={() => onSelectCategory('all')}>
            <span className="text-sm font-mono tracking-widest text-[#C5A059] uppercase">studio</span>
            <span className="text-2xl font-serif tracking-tight text-[#1A1A1B] font-semibold">KÄLLA</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059] block"></div>
          </div>

          {/* Desktop Category Nav */}
          <nav className="hidden md:flex space-x-1 lg:space-x-3">
            {CATEGORIES.map((category) => (
              <button
                id={`cat-nav-${category.id}`}
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#1A1A1B] text-white shadow-sm'
                    : 'text-[#6B6B6B] hover:text-[#1A1A1B] hover:bg-white border border-transparent hover:border-[#E5E3DF]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </nav>

          {/* Search, History & Cart */}
          <div className="flex items-center space-x-3">
            {/* Search Input Container */}
            <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-44 sm:w-64' : 'w-10'}`}>
              {isSearchOpen && (
                <input
                  id="search-input-field"
                  type="text"
                  placeholder="Поиск мебели..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-3 pr-10 py-1.5 rounded-full text-xs bg-white text-[#1A1A1B] placeholder-[#6B6B6B]/40 border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059]"
                  autoFocus
                />
              )}
              <button
                id="search-toggle-btn"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="absolute right-0 p-2 text-[#1A1A1B] hover:text-[#C5A059] transition-colors bg-transparent rounded-full"
                aria-label="Поиск"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* History Link */}
            <button
              id="history-btn"
              onClick={onOpenHistory}
              className="p-2 text-[#1A1A1B] hover:text-[#C5A059] transition-colors relative group"
              title="История заказов"
            >
              <History className="w-5 h-5" />
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full hidden group-hover:block bg-[#1A1A1B] text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap z-50">
                Мои заказы
              </span>
            </button>

            {/* Cart Trigger */}
            <button
              id="cart-trigger-btn"
              onClick={onOpenCart}
              className="p-2 text-[#1A1A1B] hover:text-[#C5A059] transition-colors relative group"
              title="Открыть корзину"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute top-1 right-1 w-4.5 h-4.5 rounded-full bg-[#C5A059] text-[#F9F8F6] text-[10px] font-mono flex items-center justify-center font-bold border-2 border-[#F9F8F6]">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile secondary category navigation panel */}
        <div className="md:hidden flex overflow-x-auto pb-3 gap-2 scrollbar-none border-t border-[#E5E3DF]/25 pt-2">
          {CATEGORIES.map((category) => (
            <button
              id={`cat-mob-${category.id}`}
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-[#1A1A1B] text-white'
                  : 'text-[#6B6B6B] hover:text-[#1A1A1B] bg-[#E5E3DF]/20 border border-transparent'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
