import React, { useState } from 'react';
import { ArrowLeft, Package, Calendar, MapPin, Truck, ChevronDown, ChevronUp, Clock, Phone } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryProps {
  orders: Order[];
  onBack: () => void;
  onClearHistory?: () => void;
}

export default function OrderHistory({ orders, onBack, onClearHistory }: OrderHistoryProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', minimumFractionDigits: 0 }).format(price);
  };

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div id="order-history-container" className="max-w-4xl mx-auto px-4 py-8">
      {/* Back to Catalogue */}
      <button
        id="history-back-btn"
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#1A1A17]/60 hover:text-[#1A1A17] mb-6 cursor-pointer bg-transparent border-none focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4" /> Назад в магазин
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-[#EADEC9]/30 mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#1A1A17] leading-tight">История ваших заказов</h1>
          <p className="text-xs text-[#1A1A17]/55 mt-1">
            Здесь хранятся чеки ваших симуляционных транзакций и статус транспортировки мебели KÄLLA.
          </p>
        </div>
        
        {orders.length > 0 && onClearHistory && (
          <button
            id="clear-logs-btn"
            onClick={onClearHistory}
            className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-mono rounded-xl transition-all self-start sm:self-center"
          >
            Очистить историю
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        /* Empty Case */
        <div className="bg-white rounded-3xl border border-[#EADEC9]/30 p-8 sm:p-12 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#EADEC9]/20 flex items-center justify-center text-[#8C5D45] mx-auto mb-4">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="text-base font-serif font-semibold text-[#1A1A17] mb-1">Заказы не найдены</h3>
          <p className="text-xs text-[#1A1A17]/55 max-w-sm mx-auto mb-6">
            Вы еще не совершали покупок. Добавьте понравившиеся товары из каталога в корзину и проведите симуляционную оплату.
          </p>
          <button
            id="history-shop-now-btn"
            onClick={onBack}
            className="bg-[#1A1A17] hover:bg-[#8C5D45] text-white py-3 px-6 rounded-xl text-xs font-medium uppercase tracking-wider transition-all"
          >
            Перейти к каталогу мебели
          </button>
        </div>
      ) : (
        /* Orders list */
        <div className="space-y-4">
          {orders.map((order) => {
            const isExpanded = expandedOrderId === order.id;
            return (
              <div
                id={`history-card-${order.id}`}
                key={order.id}
                className="bg-white rounded-2xl border border-[#EADEC9]/30 overflow-hidden shadow-xs hover:shadow-sm transition-all"
              >
                {/* Header overview row */}
                <div
                  onClick={() => toggleOrderExpand(order.id)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF9F6]/40 transition-colors"
                >
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-y-2 sm:gap-x-6 lg:gap-x-10 text-xs text-[#1A1A17]/70 font-mono">
                    <div>
                      <span className="block text-[9px] text-[#1A1A17]/40 uppercase tracking-wider mb-0.5">Ордер</span>
                      <span className="text-[#1A1A17] font-bold">{order.id}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-[#1A1A17]/40 uppercase tracking-wider mb-0.5">Дата заказа</span>
                      <span className="text-[#1A1A17]">{order.date.split(' в ')[0] || order.date}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-[#1A1A17]/40 uppercase tracking-wider mb-0.5">Получатель</span>
                      <span className="text-[#1A1A17] truncate max-w-36 block">{order.shippingAddress.name}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-[#1A1A17]/40 uppercase tracking-wider mb-0.5">Итоговая сумма</span>
                      <span className="text-[#8C5D45] font-bold">{formatPrice(order.totalAmount)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3.5 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EADEC9]/15">
                    {/* Paid tag */}
                    <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] uppercase font-bold tracking-wider rounded-full border border-green-200 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Оплачен
                    </span>
                    
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-[#1A1A17]/40" /> : <ChevronDown className="w-5 h-5 text-[#1A1A17]/40" />}
                  </div>
                </div>

                {/* Expanded delivery flow and details */}
                {isExpanded && (
                  <div className="border-t border-[#EADEC9]/20 p-5 bg-[#FAF9F6]/50 space-y-6">
                    
                    {/* Live delivery tracking progress bar */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A17]/50 block mb-4">Статус комплектации и доставки</span>
                      <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute top-4 left-4 right-4 sm:left-1/12 sm:right-1/12 h-1 bg-dashed bg-slate-200 z-0">
                          <div className="bg-[#8C5D45] h-full w-2/3"></div>
                        </div>

                        {/* Milestones */}
                        <div className="relative z-10 grid grid-cols-4 text-center">
                          {/* Step 1 */}
                          <div className="flex flex-col items-center">
                            <div className="w-9 h-9 rounded-full bg-[#1A1A17] text-white flex items-center justify-center font-bold text-xs shadow-sm border-2 border-white">✓</div>
                            <span className="text-[10px] font-medium text-[#1A1A17] mt-2 block">Оплачен</span>
                            <span className="text-[8px] text-[#1A1A17]/45 font-mono">11:35</span>
                          </div>

                          {/* Step 2 */}
                          <div className="flex flex-col items-center">
                            <div className="w-9 h-9 rounded-full bg-[#1A1A17] text-white flex items-center justify-center font-bold text-xs shadow-sm border-2 border-white">✓</div>
                            <span className="text-[10px] font-medium text-[#1A1A17] mt-2 block">Комплектация</span>
                            <span className="text-[8px] text-[#1A1A17]/45 font-mono">В процессе</span>
                          </div>

                          {/* Step 3 */}
                          <div className="flex flex-col items-center">
                            <div className="w-9 h-9 rounded-full bg-white text-[#8C5D45] border-2 border-[#8C5D45] flex items-center justify-center font-bold text-xs animate-pulse">3</div>
                            <span className="text-[10px] font-medium text-[#8C5D45] mt-2 block">В пути</span>
                            <span className="text-[8px] text-[#1A1A17]/45 font-mono">Ожидает</span>
                          </div>

                          {/* Step 4 */}
                          <div className="flex flex-col items-center">
                            <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 border border-slate-200 flex items-center justify-center font-bold text-xs">4</div>
                            <span className="text-[10px] font-medium text-slate-400 mt-2 block">Вручен</span>
                            <span className="text-[8px] text-slate-400 font-mono">Скоро</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
                      {/* Shipping info block */}
                      <div className="bg-white p-4 rounded-xl border border-[#EADEC9]/20 text-xs space-y-2.5">
                        <h4 className="font-serif font-bold text-[#1A1A17] flex items-center gap-1.5 border-b border-[#FAF9F6] pb-1.5">
                          <MapPin className="w-4 h-4 text-[#8C5D45]" /> Информация о доставке
                        </h4>
                        <div className="space-y-1 font-mono text-[#1A1A17]/75">
                          <p><span className="text-[#1A1A17]/40">Трек-номер:</span> <span className="text-[#8C5D45] font-bold">{order.trackingNumber}</span></p>
                          <p><span className="text-[#1A1A17]/40">Получатель:</span> <span className="font-semibold text-[#1A1A17]">{order.shippingAddress.name}</span></p>
                          <p><span className="text-[#1A1A17]/40">Телефон:</span> {order.shippingAddress.phone}</p>
                          <p><span className="text-[#1A1A17]/40">Адрес:</span> {order.shippingAddress.city}, {order.shippingAddress.address}</p>
                          <p><span className="text-[#1A1A17]/40">Индекс:</span> {order.shippingAddress.postalCode}</p>
                        </div>
                      </div>

                      {/* Items receipt invoice breakdown */}
                      <div className="bg-white p-4 rounded-xl border border-[#EADEC9]/20 text-xs space-y-2.5">
                        <h4 className="font-serif font-bold text-[#1A1A17] flex items-center gap-1.5 border-b border-[#FAF9F6] pb-1.5">
                          <Truck className="w-4 h-4 text-[#8C5D45]" /> Детализация заказа
                        </h4>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-[#FAF9F6]/40 p-1.5 rounded-lg">
                              <div>
                                <span className="font-serif text-[#1A1A17]">{item.product.name}</span>
                                <span className="text-[9px] text-[#1A1A17]/50 block font-mono">Цвет: {item.selectedColor}</span>
                              </div>
                              <span className="font-mono text-[#1A1A17]/75">{item.quantity} шт × {formatPrice(item.product.price)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-[#FAF9F6] pt-1.5 flex justify-between font-mono font-bold text-sm text-[#1A1A17]">
                          <span>Итого оплачено:</span>
                          <span className="text-[#8C5D45]">{formatPrice(order.totalAmount)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Support center banner */}
                    <div className="bg-white p-3 rounded-xl border border-amber-100 flex items-center justify-between text-xs text-amber-950 font-mono">
                      <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-[#8C5D45]" /> Возникли вопросы по установке или доставке?</span>
                      <a href="tel:+380800505152" className="text-[#8C5D45] hover:underline font-bold">+380 (800) 50-51-52</a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
