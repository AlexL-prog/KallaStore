import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Shield, Award } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, color: string, quantity: number) => void;
  onRemoveItem: (productId: string, color: string) => void;
  onProceedToCheckout: (appliedPromo: string, discountPct: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0); // overall percentage
  const [promoMessage, setPromoMessage] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', minimumFractionDigits: 0 }).format(price);
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 20000;
  const rawShipping = subtotal > FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 500;
  
  const discountAmount = Math.round((subtotal * promoDiscount) / 100);
  const totalAmount = subtotal - discountAmount + rawShipping;

  const handleApplyPromo = () => {
    const trimmed = promoCode.trim().toUpperCase();
    if (trimmed === 'KALLA10' || trimmed === 'NORDIC10') {
      setPromoDiscount(10);
      setPromoMessage('Промокод успешной применен! Скидка 10%');
      setPromoApplied(true);
    } else if (trimmed === 'HOUSE15' || trimmed === 'DREAM15') {
      setPromoDiscount(15);
      setPromoMessage('Промокод на новоселье применен! Скидка 15%');
      setPromoApplied(true);
    } else {
      setPromoMessage('Неверный промокод. Попробуйте KALLA10 или HOUSE15');
      setPromoApplied(false);
      setPromoDiscount(0);
    }
  };

  const handleClearPromo = () => {
    setPromoCode('');
    setPromoDiscount(0);
    setPromoMessage('');
    setPromoApplied(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        id="cart-overlay-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
      ></div>

      {/* Drawer sheet container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div id="cart-drawer-sheet" className="w-screen max-w-lg bg-[#F9F8F6] border-l border-[#E5E3DF] shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="px-5 py-6 sm:px-6 border-b border-[#E5E3DF]/50 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-serif font-semibold text-[#1A1A1B]">Ваша корзина</h2>
              <span className="text-xs font-mono bg-[#C5A059]/10 text-[#C5A059] px-2.5 py-0.5 rounded-full font-bold">
                {cartItems.reduce((acc, current) => acc + current.quantity, 0)} шт
              </span>
            </div>
            <button
              id="close-cart-btn"
              onClick={onClose}
              className="p-2 -mr-2 text-[#1A1A1B]/60 hover:text-[#1A1A1B] hover:bg-[#F9F8F6] rounded-full transition-all"
            >
               <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-72 text-center p-4">
                <div className="w-16 h-16 rounded-full bg-[#E5E3DF]/30 flex items-center justify-center text-[#C5A059] mb-4">
                  <Trash2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-serif font-medium text-[#1A1A1B] mb-1">Корзина пуста</h3>
                <p className="text-xs text-[#6B6B6B] max-w-xs mb-6">
                  Наполните вашу корзину изысканными предметами интерьера из нашего нового каталога.
                </p>
                <button
                  id="cart-return-to-shop"
                  onClick={onClose}
                  className="px-4 py-2 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-white rounded-xl text-xs font-medium uppercase tracking-wider transition-all"
                >
                  Вернуться в магазин
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  id={`cart-item-${item.product.id}-${item.selectedColor.replace(/\s+/g, '')}`}
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-[#E5E3DF]/40 shadow-xs hover:shadow-sm transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#F3F2EF] flex-shrink-0 border border-[#E5E3DF]/20">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  {/* Core Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif text-sm sm:text-base text-[#1A1A1B] font-medium leading-snug line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          id={`del-cart-item-${item.product.id}`}
                          onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                          className="text-[#1A1A1B]/35 hover:text-red-600 p-0.5"
                          title="Удалить из корзины"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      {/* Color Selected tag */}
                      <span className="text-[10px] font-mono uppercase bg-[#F9F8F6] text-[#C5A059] px-2 py-0.5 rounded border border-[#E5E3DF] inline-block mt-0.5">
                        {item.selectedColor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Adjust Counter */}
                      <div className="flex items-center border border-[#E5E3DF] rounded-lg overflow-hidden bg-[#F9F8F6] h-8">
                        <button
                          id={`dec-qty-cart-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                          className="px-2 text-[#6B6B6B] hover:text-[#1A1A1B] hover:bg-white h-full transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 font-mono text-xs font-bold text-[#1A1A1B]">
                          {item.quantity}
                        </span>
                        <button
                          id={`inc-qty-cart-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                          className="px-2 text-[#6B6B6B] hover:text-[#1A1A1B] hover:bg-white h-full transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line-item subtotal */}
                      <span className="text-xs sm:text-sm font-mono font-semibold text-[#1A1A1B]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Area with Price Checkout Actions */}
          {cartItems.length > 0 && (
            <div className="border-t border-[#E5E3DF] bg-white p-5 sm:p-6 space-y-4 shadow-md">
              
              {/* Promo Code Input Panel */}
              <div className="pb-3 border-b border-[#E5E3DF]/50">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1.5">
                  У вас есть промокод? (доступно: <span className="font-semibold text-[#C5A059]">KALLA10</span>, <span className="font-semibold text-[#C5A059]">HOUSE15</span>)
                </span>
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    placeholder="Например: KALLA10"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="flex-grow text-xs pl-3 py-2 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] uppercase font-mono disabled:opacity-60"
                  />
                  {promoApplied ? (
                    <button
                      id="clear-promo-btn"
                      onClick={handleClearPromo}
                      className="px-3 py-2 text-xs font-medium text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 rounded-lg transition-all"
                    >
                      Сбросить
                    </button>
                  ) : (
                    <button
                      id="apply-promo-btn"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 text-xs font-medium bg-[#1A1A1B] text-white hover:bg-[#C5A059] rounded-lg transition-all"
                    >
                      Применить
                    </button>
                  )}
                </div>
                {promoMessage && (
                  <p className={`text-[11px] mt-1.5 font-medium ${promoApplied ? 'text-green-700' : 'text-amber-700'}`}>
                    {promoMessage}
                  </p>
                )}
              </div>

              {/* Subtotal & Free Shipping Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-[#6B6B6B]">
                  <span>Стоимость товаров:</span>
                  <span className="font-mono">{formatPrice(subtotal)}</span>
                </div>
                
                {promoApplied && (
                  <div className="flex justify-between text-xs text-green-700 font-medium">
                    <span>Скидка ({promoDiscount}%):</span>
                    <span className="font-mono">-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-xs text-[#6B6B6B]">
                  <span>Доставка:</span>
                  <span className="font-mono">
                    {rawShipping === 0 ? (
                      <span className="text-green-700 font-medium">Бесплатно</span>
                    ) : (
                      formatPrice(rawShipping)
                    )}
                  </span>
                </div>

                {/* Shipping progression bar details */}
                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <div className="bg-[#F9F8F6] p-2.5 rounded-lg border border-[#E5E3DF]/50 text-[10px] text-[#6B6B6B]">
                    Добавьте товаров еще на <span className="font-mono font-bold">{formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)}</span> для <span className="text-[#C5A059] font-bold">бесплатной доставки</span>.
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-[#C5A059] h-full" style={{ width: `${(subtotal / FREE_SHIPPING_THRESHOLD) * 100}%` }}></div>
                    </div>
                  </div>
                )}
                
                {subtotal >= FREE_SHIPPING_THRESHOLD && (
                  <div className="bg-green-50 text-green-800 text-[10px] p-2.5 rounded-lg border border-green-200 flex items-center gap-1.5 font-medium">
                    <Award className="w-3.5 h-3.5 text-green-700" /> Вы получили бесплатную премиум-доставку мебели!
                  </div>
                )}

                <div className="flex justify-between text-base font-serif font-bold text-[#1A1A1B] border-t border-[#E5E3DF]/50 pt-3.5">
                  <span>Итого к оплате:</span>
                  <span className="font-mono text-lg">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Action */}
              <button
                id="cart-checkout-submit"
                onClick={() => onProceedToCheckout(promoApplied ? promoCode : '', promoDiscount)}
                className="w-full bg-[#1A1A1B] hover:bg-[#C5A059] text-white py-3.5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99]"
              >
                <span>Перейти к оформлению и оплате</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex justify-center items-center gap-1.5 text-[10px] text-[#6B6B6B]/60 font-mono tracking-wider uppercase">
                <Shield className="w-3.5 h-3.5 text-green-600" /> Безопасная симуляция SSL-оплаты 256-бит
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
