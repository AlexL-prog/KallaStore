import React, { useState } from 'react';
import { X, Star, Check, Plus, Minus, Truck, ShieldCheck, Heart } from 'lucide-react';
import { Product } from '../types';
import { MOCK_REVIEWS } from '../data/products';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, quantity: number) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailsModalProps) {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colorOptions[0] || 'Стандарт');
  const [quantity, setQuantity] = useState(1);
  const [isWished, setIsWished] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', minimumFractionDigits: 0 }).format(price);
  };

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
      {/* Backdrop */}
      <div
        id="modal-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      {/* Sheet Content Card */}
      <div className="relative bg-[#F9F8F6] w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-[#E5E3DF] z-10 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/80 backdrop-blur-md text-[#1A1A1B] hover:bg-[#1A1A1B] hover:text-white transition-all shadow-sm"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Images */}
        <div className="w-full md:w-1/2 bg-white flex flex-col p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#E5E3DF]/50">
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F3F2EF]">
            <img
              src={product.images[activeImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Carousel Selector Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  id={`thumb-btn-${i}`}
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative flex-shrink-0 w-16 sm:w-20 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIndex === i ? 'border-[#C5A059]' : 'border-transparent hover:border-[#E5E3DF]'
                  }`}
                >
                  <img src={img} alt={`${product.name} gallery ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Description & Interactivity */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[85vh] md:max-h-none flex flex-col justify-between">
          <div>
            {/* Header / Brand */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase font-semibold">
                ДИЗАЙН: {product.designer}
              </span>
              <div className="flex items-center gap-1 bg-[#F59E0B]/10 text-[#F59E0B] px-2.5 py-0.5 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-xs font-mono font-bold">{product.rating}</span>
                <span className="text-[10px] text-[#6B6B6B]/60">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#1A1A1B] mb-2 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-xl sm:text-2xl font-mono text-[#1A1A1B] font-semibold mb-5">
              {formatPrice(product.price)}
            </p>

            <div className="border-t border-[#E5E3DF]/50 pt-4 mb-5">
              <p className="text-sm text-[#6B6B6B] leading-relaxed mb-4">
                {product.description}
              </p>
            </div>

            {/* Physical Specs */}
            <div className="grid grid-cols-2 gap-4 bg-white/60 rounded-2xl p-4 border border-[#E5E3DF]/45 mb-5 text-xs">
              <div>
                <span className="text-[#6B6B6B]/60 block mb-0.5">Размеры:</span>
                <span className="font-mono text-[#1A1A1B] font-medium">{product.dimensions}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B]/60 block mb-0.5">Материалы:</span>
                <span className="text-[#1A1A1B] font-medium">{product.material}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B]/60 block mb-0.5">Отделка:</span>
                <span className="text-[#1A1A1B] font-medium">{product.finish}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B]/60 block mb-0.5">Доступность:</span>
                <span className={`font-semibold ${product.availability ? 'text-green-700' : 'text-amber-700'}`}>
                  {product.availability ? 'В наличии на складе' : 'Предзаказ (3-4 недели)'}
                </span>
              </div>
            </div>

            {/* Color Configurator */}
            <div className="mb-5">
              <span className="text-xs font-mono tracking-wider text-[#6B6B6B] block mb-2.5 uppercase">
                Выберите исполнение / цвет:
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colorOptions.map((color) => (
                  <button
                    id={`color-btn-${color.replace(/\s+/g, '')}`}
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                      selectedColor === color
                        ? 'bg-[#1A1A1B] text-white border-[#1A1A1B] shadow-sm'
                        : 'bg-white text-[#1A1A1B]/85 border-[#E5E3DF] hover:border-[#C5A059]'
                    }`}
                  >
                    {selectedColor === color && <Check className="w-3.5 h-3.5" />}
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications features list */}
            <div className="mb-6">
              <span className="text-xs font-mono tracking-wider text-[#6B6B6B] block mb-2.5 uppercase">Особенности модели:</span>
              <ul className="space-y-1.5">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="text-xs text-[#1A1A1B]/75 flex items-start gap-2">
                    <span className="text-[#C5A059] mt-0.5">&#8226;</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Call to action panel */}
          <div className="mt-auto border-t border-[#E5E3DF]/50 pt-4">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex flex-col">
                <span className="text-[10px] text-[#6B6B6B]/60 uppercase font-mono tracking-wider">Итоговая стоимость</span>
                <span className="text-lg sm:text-xl font-mono text-[#1A1A1B] font-bold">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>

              {/* Counter Selector */}
              <div className="flex items-center border border-[#E5E3DF] bg-white rounded-xl overflow-hidden shadow-sm h-11">
                <button
                  id="dec-qty-btn"
                  onClick={handleDecrement}
                  className="px-3.5 text-[#6B6B6B]/60 hover:text-[#1A1A1B] hover:bg-[#F9F8F6] h-full transition-colors flex items-center"
                  aria-label="Уменьшить"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-mono font-bold text-[#1A1A1B]">
                  {quantity}
                </span>
                <button
                  id="inc-qty-btn"
                  onClick={handleIncrement}
                  className="px-3.5 text-[#6B6B6B]/60 hover:text-[#1A1A1B] hover:bg-[#F9F8F6] h-full transition-colors flex items-center"
                  aria-label="Увеличить"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                id="modal-add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={!product.availability && quantity > 1}
                className="flex-grow bg-[#1A1A1B] hover:bg-[#C5A059] text-white py-3.5 px-6 rounded-xl font-medium text-sm transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
              >
                Добавить в корзину
              </button>

              <button
                id="wishlist-toggle-btn"
                onClick={() => setIsWished(!isWished)}
                className={`p-3.5 rounded-xl border transition-all ${
                  isWished
                    ? 'bg-[#DF5A5A]/10 border-[#DF5A5A]/30 text-[#DF5A5A]'
                    : 'bg-white border-[#E5E3DF] text-[#1A1A1B] hover:text-[#DF5A5A]'
                }`}
                title="Добавить в избранное"
              >
                <Heart className={`w-5 h-5 ${isWished ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Fast guarantees */}
            <div className="flex justify-between items-center mt-4 text-[10px] text-[#6B6B6B]/50 uppercase font-mono tracking-widest px-1">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#C5A059]" /> Бесплатная доставка от 20 тыс. ₴
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> 2 года гарантии бренда
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
