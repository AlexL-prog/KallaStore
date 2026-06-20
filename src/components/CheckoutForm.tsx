import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, CheckCircle, Truck, Printer, Phone } from 'lucide-react';
import { CartItem, ShippingAddress, Order } from '../types';

interface CheckoutFormProps {
  cartItems: CartItem[];
  appliedPromo: string;
  discountPct: number;
  onBack: () => void;
  onPaymentSuccess: (newOrder: Order) => void;
}

export default function CheckoutForm({
  cartItems,
  appliedPromo,
  discountPct,
  onBack,
  onPaymentSuccess,
}: CheckoutFormProps) {
  // Shipping form state
  const [address, setAddress] = useState<ShippingAddress>({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    shippingMethod: 'standard',
  });

  // Credit card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  // UI state
  const [focusedField, setFocusedField] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [formErrors, setFormErrors] = useState<string>('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const FREE_SHIPPING_THRESHOLD = 20000;
  
  const rawShipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : 500;
  const shippingCost = address.shippingMethod === 'express' ? rawShipping + 300 : rawShipping;
  const totalAmount = subtotal - discountAmount + shippingCost;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', minimumFractionDigits: 0 }).format(price);
  };

  // Card formatting helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const formatted = value.match(/.{1,4}/g)?.join(' ') || '';
    if (formatted.length <= 19) {
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiryDate(value);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 3) {
      setCvv(value);
    }
  };

  // Validation
  const validateForm = () => {
    if (!address.name.trim()) return 'Укажите ФИО получателя';
    if (!address.phone.trim() || address.phone.length < 8) return 'Укажите верный контактный телефон';
    if (!address.address.trim()) return 'Укажите точный адрес доставки';
    if (!address.city.trim()) return 'Укажите город доставки';
    if (!address.postalCode.trim() || address.postalCode.length < 5) return 'Укажите почтовый индекс';
    
    // Payment validation
    const cleanCard = cardNumber.replace(/\s+/g, '');
    if (cleanCard.length !== 16) return 'Номер карты должен состоять из 16 цифр';
    if (!cardName.trim()) return 'Укажите имя владельца карты латиницей';
    if (expiryDate.length !== 5) return 'Укажите срок действия карты в формате ММ/ГГ';
    if (cvv.length !== 3) return 'Укажите 3-значный код CVV на обратной стороне';

    return '';
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setFormErrors(errorMsg);
      // scroll to error
      document.getElementById('checkout-form-container')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setFormErrors('');
    setIsProcessing(true);
    setProcessStep(1);

    // Simulate payment sequence pipeline
    setTimeout(() => {
      setProcessStep(2); // Connecting to gate
      setTimeout(() => {
        setProcessStep(3); // Authorizing
        setTimeout(() => {
          setProcessStep(4); // Securing funds
          setTimeout(() => {
            // Generate final order schema
            const trackingNum = 'KL-' + Math.floor(100000 + Math.random() * 900000);
            const mockOrder: Order = {
              id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
              date: new Date().toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }),
              items: [...cartItems],
              subtotal,
              shippingCost,
              totalAmount,
              shippingAddress: { ...address },
              paymentStatus: 'paid',
              paymentCardMasked: '•••• ' + cardNumber.substring(cardNumber.length - 4),
              trackingNumber: trackingNum,
            };

            onPaymentSuccess(mockOrder);
            setCompletedOrder(mockOrder);
            setIsProcessing(false);
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <div id="checkout-form-container" className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Back CTA */}
      {!completedOrder && !isProcessing && (
        <button
          id="checkout-back-btn"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#1A1A1B]/60 hover:text-[#1A1A1B] mb-6 cursor-pointer bg-transparent border-none focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" /> Назад к корзине
        </button>
      )}

      {/* 1. Normal checkout screen */}
      {!completedOrder && !isProcessing && (
        <form onSubmit={handleSubmitPayment} className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* LEFT: Address and Payment Inputs */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Warning Message Bar */}
            {formErrors && (
              <div className="bg-red-50 text-red-800 p-4 rounded-xl text-xs border border-red-200 font-medium">
                {formErrors}
              </div>
            )}

            {/* SECTION 1: Shipping Address */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E5E3DF] shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E5E3DF]/50">
                <div className="w-6 h-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center text-xs font-bold font-mono">1</div>
                <h3 className="text-base font-serif font-semibold text-[#1A1A1B]">Адрес и способ доставки</h3>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">ФИО Получателя *</label>
                  <input
                    id="shipping-name-input"
                    type="text"
                    required
                    placeholder="Александр Иванов"
                    value={address.name}
                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                    className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Телефон *</label>
                    <input
                      id="shipping-phone-input"
                      type="tel"
                      required
                      placeholder="+380 (50) 123-45-67"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Почтовый индекс *</label>
                    <input
                      id="shipping-code-input"
                      type="text"
                      required
                      placeholder="01001"
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Город *</label>
                    <input
                      id="shipping-city-input"
                      type="text"
                      required
                      placeholder="Киев"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Точный адрес доставки *</label>
                    <input
                      id="shipping-full-address"
                      type="text"
                      required
                      placeholder="ул. Крещатик, д. 24, кв. 15"
                      value={address.address}
                      onChange={(e) => setAddress({ ...address, address: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                {/* Shipping Method */}
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-2 font-semibold">Метод доставки мебели</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      id="ship-std-label"
                      className={`p-3 rounded-lg border text-xs cursor-pointer flex flex-col justify-between transition-all ${
                        address.shippingMethod === 'standard'
                          ? 'border-[#C5A059] bg-[#C5A059]/5 text-[#1A1A1B]'
                          : 'border-[#E5E3DF] hover:border-[#1A1A1B]/60 text-[#6B6B6B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={address.shippingMethod === 'standard'}
                        onChange={() => setAddress({ ...address, shippingMethod: 'standard' })}
                        className="sr-only"
                      />
                      <span className="font-semibold block text-[#1A1A1B]">Стандартная курьерская</span>
                      <span className="text-[10px] text-[#6B6B6B]/80 mt-1">Доставка в квартиру, 3-5 дней</span>
                      <span className="text-[11px] font-mono mt-1 font-bold text-[#C5A059]">{rawShipping === 0 ? 'Бесплатно' : formatPrice(rawShipping)}</span>
                    </label>

                    <label
                      id="ship-exp-label"
                      className={`p-3 rounded-lg border text-xs cursor-pointer flex flex-col justify-between transition-all ${
                        address.shippingMethod === 'express'
                          ? 'border-[#C5A059] bg-[#C5A059]/5 text-[#1A1A1B]'
                          : 'border-[#E5E3DF] hover:border-[#1A1A1B]/60 text-[#6B6B6B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={address.shippingMethod === 'express'}
                        onChange={() => setAddress({ ...address, shippingMethod: 'express' })}
                        className="sr-only"
                      />
                      <span className="font-semibold block text-[#1A1A1B]">Премиум экспресс</span>
                      <span className="text-[10px] text-[#6B6B6B]/80 mt-1">Установка, сборка, 1-2 дня</span>
                      <span className="text-[11px] font-mono mt-1 font-bold text-[#C5A059]">{formatPrice(rawShipping + 300)}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: Online Bank Card payment with visual updating asset */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E5E3DF] shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E5E3DF]/50">
                <div className="w-6 h-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center text-xs font-bold font-mono">2</div>
                <h3 className="text-base font-serif font-semibold text-[#1A1A1B]">Онлайн-оплата на сайте</h3>
              </div>

              {/* LIVE UPDATE CREDIT CARD Mockup */}
              <div className="relative py-2 flex justify-center">
                <div
                  id="visual-mock-card"
                  className={`relative w-80 h-48 rounded-2xl p-5 shadow-xl transition-all duration-500 overflow-hidden transform ${
                    focusedField === 'cvv' ? '[transform:rotateY(10deg)] scale-102 bg-slate-900 border-2 border-[#C5A059]/50' : 'bg-gradient-to-tr from-[#1E2022] via-[#2F3136] to-[#45484F] text-white'
                  }`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.06),transparent)]"></div>
                  
                  {focusedField === 'cvv' ? (
                    /* BACK SIDE OF CREDIT CARD Mockup */
                    <div className="flex flex-col justify-between h-full py-1 text-white">
                      <div className="bg-black/90 w-full h-8 -mx-5 mt-2"></div>
                      <div className="flex justify-end items-center mr-1">
                        <span className="text-[9px] font-mono tracking-widest text-white/50 mr-2 uppercase">SECURE CODE</span>
                        <div className="bg-white text-slate-900 px-3 py-1 text-sm font-mono tracking-widest rounded text-right font-bold w-14">
                          {cvv || '•••'}
                        </div>
                      </div>
                      <span className="text-[8px] font-mono tracking-wider text-white/40 leading-none">
                        Симуляционная демонстрационная банковская карта. Транзакции безопасны.
                      </span>
                    </div>
                  ) : (
                    /* FRONT SIDE OF CREDIT CARD Mockup */
                    <div className="flex flex-col justify-between h-full">
                      <div className="flex justify-between items-start">
                        {/* Chip Graphic and brand */}
                        <div className="w-10 h-7 rounded-sm bg-gradient-to-r from-yellow-300 via-amber-400 to-[#D4AF37] border border-amber-500/30 flex items-center justify-center p-1">
                          <div className="grid grid-cols-3 gap-0.5 w-full h-full opacity-65">
                            <div className="border border-black/10 rounded-xs"></div>
                            <div className="border border-black/10 rounded-xs"></div>
                            <div className="border border-black/10 rounded-xs"></div>
                            <div className="border border-black/10 rounded-xs"></div>
                            <div className="border border-black/10 rounded-xs"></div>
                            <div className="border border-black/10 rounded-xs"></div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold tracking-widest text-[#C5A059]">KÄLLA SECURE</span>
                      </div>

                      {/* Card Number */}
                      <div className="text-lg font-mono tracking-widest text-white text-center my-3 min-h-8">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      {/* Expiry and Cardholder info */}
                      <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-white/40 uppercase font-mono tracking-wider">Владелец</span>
                          <span className="text-xs font-mono tracking-wide uppercase truncate max-w-44">
                            {cardName || 'CARDHOLDER NAME'}
                          </span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[8px] text-white/40 uppercase font-mono tracking-wider">Срок</span>
                          <span className="text-xs font-mono">
                            {expiryDate || 'MM/YY'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Secure Transaction Info */}
              <div className="bg-[#F9F8F6] p-3.5 rounded-xl border border-[#E5E3DF]/50 flex items-start gap-2 text-[11px] text-[#6B6B6B]">
                <Lock className="w-4 h-4 text-[#C5A059] mt-0.5 flex-shrink-0" />
                <span>
                  Это защищенная среда оплаты. Ваши данные не передаются третьим лицам и защищены алгоритмом SHA-256. Тестовые транзакции обрабатываются мгновенно в песочнице.
                </span>
              </div>

              {/* Form card input elements */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Номер банковской карты *</label>
                  <input
                    id="card-number-input"
                    type="text"
                    required
                    maxLength={19}
                    placeholder="4400 1234 5678 9010"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    onFocus={() => setFocusedField('cardNumber')}
                    onBlur={() => setFocusedField('')}
                    className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] font-mono"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Имя владельца * (Латиницей как на карте)</label>
                  <input
                    id="card-holder-input"
                    type="text"
                    required
                    placeholder="SERGEI IVANOV"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    onFocus={() => setFocusedField('cardName')}
                    onBlur={() => setFocusedField('')}
                    className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] font-mono placeholder:lowercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Срок действия *</label>
                    <input
                      id="card-expiry-input"
                      type="text"
                      required
                      maxLength={5}
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={handleExpiryChange}
                      onFocus={() => setFocusedField('expiryDate')}
                      onBlur={() => setFocusedField('')}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-wider text-[#6B6B6B] block mb-1 font-semibold">Код CVV *</label>
                    <input
                      id="card-cvv-input"
                      type="password"
                      required
                      maxLength={3}
                      placeholder="•••"
                      value={cvv}
                      onChange={handleCvvChange}
                      onFocus={() => setFocusedField('cvv')}
                      onBlur={() => setFocusedField('')}
                      className="w-full text-xs px-3 py-2.5 rounded-lg bg-[#F9F8F6] border border-[#E5E3DF] focus:outline-none focus:border-[#C5A059] font-mono text-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: SUMMARY TABLE & PLACE ORDER CTA */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-[#E5E3DF] shadow-sm space-y-4 md:sticky md:top-24">
              <h3 className="text-base font-serif font-semibold text-[#1A1A1B] pb-2 border-b border-[#E5E3DF]/50">
                Ваш заказ
              </h3>

              {/* Items rowlist */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {cartItems.map((item, id) => (
                  <div key={id} className="flex justify-between gap-3 text-xs">
                    <div className="flex gap-2">
                      <span className="font-mono text-[#C5A059] font-bold">{item.quantity}×</span>
                      <div className="flex flex-col">
                        <span className="text-[#1A1A1B] font-serif leading-tight">{item.product.name}</span>
                        <span className="text-[10px] text-[#6B6B6B] font-mono italic">{item.selectedColor}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[#1A1A1B] flex-shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing details schema */}
              <div className="border-t border-[#E5E3DF]/50 pt-3.5 space-y-2 text-xs">
                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Стоимость мебели:</span>
                  <span className="font-mono">{formatPrice(subtotal)}</span>
                </div>
                
                {discountPct > 0 && (
                  <div className="flex justify-between text-green-700 font-medium">
                    <span>Скидка по промокоду ({discountPct}%):</span>
                    <span className="font-mono">-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#6B6B6B]">
                  <span>Доставка ({address.shippingMethod === 'express' ? 'Премиум' : 'Обычная'}):</span>
                  <span className="font-mono">
                    {shippingCost === 0 ? (
                      <span className="text-green-700 font-medium">Бесплатно</span>
                    ) : (
                      formatPrice(shippingCost)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base font-serif font-bold text-[#1A1A1B] border-t border-[#E5E3DF]/50 pt-3 mt-1.5">
                  <span>Итого к оплате:</span>
                  <span className="font-mono text-lg text-[#C5A059]">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="submit-payment-button"
                type="submit"
                className="w-full bg-[#1A1A1B] hover:bg-[#C5A059] text-white py-4 rounded-xl font-medium text-xs uppercase tracking-wider transition-all shadow-md active:scale-[0.98]"
              >
                Оплатить картой {formatPrice(totalAmount)}
              </button>

              <div className="text-[9px] text-center text-[#6B6B6B] leading-relaxed font-mono mt-1">
                Нажимая кнопку, вы соглашаетесь с условиями пользовательского соглашения и даете согласие на обработку персональных данных.
              </div>
            </div>
          </div>
        </form>
      )}

      {/* 2. Loading Pipeline processing visual */}
      {isProcessing && (
        <div id="payment-loading-gate" className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E5E3DF] max-w-lg mx-auto text-center shadow-xl flex flex-col items-center justify-center space-y-6">
          {/* Animated Spinner Accent */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-[#C5A059]/15 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-[#C5A059] rounded-full animate-spin"></div>
            <CreditCard className="w-6 h-6 text-[#C5A059]" />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1B]">Безопасная онлайн транзакция</h3>
            
            {/* Steps simulation status */}
            <div className="text-xs font-mono text-[#6B6B6B] mt-2 h-4">
              {processStep === 1 && <p className="animate-pulse">Устанавливаем защищенное соединение (TLS-1.5)...</p>}
              {processStep === 2 && <p className="animate-pulse">Авторизуем банковскую карту...</p>}
              {processStep === 3 && <p className="animate-pulse">Подтверждаем оплату со стороны банка...</p>}
              {processStep === 4 && <p className="text-green-600 font-bold">Транзакция успешно завершена!</p>}
            </div>
          </div>
        </div>
      )}

      {/* 3. Successful transaction check invoice layout */}
      {completedOrder && (
        <div id="payment-invoice" className="bg-white rounded-3xl border border-[#E5E3DF] max-w-2xl mx-auto shadow-2xl overflow-hidden transition-all duration-300">
          
          {/* Brand header printout */}
          <div className="bg-[#1A1A1B] p-6 text-center text-white relative">
            <div className="absolute top-4 left-4 flex items-center gap-1 text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
              <Lock className="w-3 h-3 text-green-500" /> Оплачено
            </div>
            <h2 className="text-3xl font-serif tracking-tight font-semibold text-white">Электронный чек</h2>
            <p className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase mt-1">Ордер № {completedOrder.id}</p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Visual tick alignment */}
            <div className="flex flex-col items-center text-center">
              <CheckCircle className="w-14 h-14 text-green-600 mb-3" />
              <h3 className="text-lg font-serif font-bold text-[#1A1A1B] mb-1">Оплата прошла успешно!</h3>
              <p className="text-xs text-[#6B6B6B] max-w-sm">
                Благодарим за покупку в магазине KÄLLA. Ваш заказ передан службе комплектации и начнется подготовка мебели к отправке.
              </p>
            </div>

            {/* Quick Details Box */}
            <div className="bg-[#F9F8F6] rounded-2xl p-4 sm:p-5 border border-[#E5E3DF] grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-[#6B6B6B] block mb-0.5 uppercase tracking-wider text-[9px]">Дата и время</span>
                <span className="text-[#1A1A1B] font-semibold">{completedOrder.date}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B] block mb-0.5 uppercase tracking-wider text-[9px]">Трек-номер доставки</span>
                <span className="text-[#C5A059] font-bold">{completedOrder.trackingNumber}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B] block mb-0.5 uppercase tracking-wider text-[9px]">Карта списания</span>
                <span className="text-[#1A1A1B] font-semibold">{completedOrder.paymentCardMasked}</span>
              </div>
              <div>
                <span className="text-[#6B6B6B] block mb-0.5 uppercase tracking-wider text-[9px]">Курьерская доставка</span>
                <span className="text-[#1A1A1B] font-semibold">Нова Пошта Premium</span>
              </div>
            </div>

            {/* Final calculations details */}
            <div className="border-t border-[#E5E3DF]/50 pt-4 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-[#6B6B6B]">
                <span>Промежуточный итог:</span>
                <span>{formatPrice(completedOrder.subtotal)}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-green-700 font-semibold">
                  <span>Скидка по промокоду ({appliedPromo}):</span>
                  <span>-{formatPrice(completedOrder.subtotal - completedOrder.totalAmount + completedOrder.shippingCost)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B6B6B]">
                <span>Курьерская доставка мебели:</span>
                <span>{completedOrder.shippingCost === 0 ? 'Бесплатно' : formatPrice(completedOrder.shippingCost)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#1A1A1B] font-bold border-t border-[#E5E3DF]/50 pt-2 font-serif">
                <span>Оплаченная сумма (Итого):</span>
                <span className="font-mono text-base text-[#C5A059]">{formatPrice(completedOrder.totalAmount)}</span>
              </div>
            </div>

            {/* Print and Return buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                id="print-invoice-btn"
                onClick={() => window.print()}
                className="flex-grow border border-[#E5E3DF] hover:bg-[#1A1A1B] hover:text-white text-[#1A1A1B] py-3 rounded-xl font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
              >
                <Printer className="w-4 h-4" /> Распечатать чек
              </button>
              <button
                id="invoice-back-shop-btn"
                onClick={onBack}
                className="flex-grow bg-[#1A1A1B] hover:bg-[#C5A059] text-white py-3 rounded-xl font-medium text-xs uppercase tracking-wider transition-all shadow-md text-center"
              >
                Вернуться к покупкам
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
