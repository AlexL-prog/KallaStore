import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ChevronRight, 
  MapPin, 
  Truck, 
  Check, 
  AlertCircle, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Heart,
  ArrowRight
} from 'lucide-react';

import { Product, CartItem, Order } from './types';
import { PRODUCTS } from './data/products';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutForm from './components/CheckoutForm';
import OrderHistory from './components/OrderHistory';

export default function App() {
  // --- Persistent State ---
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('kalla_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const savedOrders = localStorage.getItem('kalla_orders');
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch {
      return [];
    }
  });

  // --- UI Interactivity State ---
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'catalog' | 'checkout' | 'history'>('catalog');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Applied checkout variables
  const [promoCode, setPromoCode] = useState('');
  const [discountPct, setDiscountPct] = useState(0);

  // Simple toast alert state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('kalla_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kalla_orders', JSON.stringify(orders));
  }, [orders]);

  // --- Handlers ---
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2800);
  };

  const handleAddToCart = (product: Product, color: string, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItemidx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingItemidx > -1) {
        const updated = [...prevCart];
        updated[existingItemidx] = {
          ...updated[existingItemidx],
          quantity: updated[existingItemidx].quantity + quantity,
        };
        triggerToast(`Обновлено количество: ${product.name} (${color}) × ${updated[existingItemidx].quantity}`);
        return updated;
      } else {
        triggerToast(`Добавлено в корзину: ${product.name} в цвете ${color}`);
        return [...prevCart, { product, quantity, selectedColor: color }];
      }
    });
  };

  const handleRemoveItem = (productId: string, color: string) => {
    setCart((prevCart) => {
      const filtered = prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedColor === color)
      );
      triggerToast('Товар удален из корзины');
      return filtered;
    });
  };

  const handleUpdateQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleProceedToCheckout = (appliedPromo: string, discount: number) => {
    setPromoCode(appliedPromo);
    setDiscountPct(discount);
    setIsCartOpen(false);
    setActiveTab('checkout');
    // scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePaymentSuccess = (newOrder: Order) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]); // Clear cart
    // Keep active tab as checkout to display the final printable invoice
  };

  const handleClearHistory = () => {
    if (window.confirm('Вы действительно хотите удалить всю историю заказов?')) {
      setOrders([]);
      triggerToast('История успешно очищена');
    }
  };

  // --- Filter Catalog ---
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.designer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.material.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="full-app-root" className="min-h-screen bg-[#FAF9F6] text-[#1A1A17] flex flex-col font-sans selection:bg-[#8C5D45]/20 selection:text-[#1A1A17]">
      
      {/* 1. Sticky Navigation Header */}
      <Header
        cartItemsCount={cart.reduce((qty, item) => qty + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenHistory={() => {
          setActiveTab('history');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('catalog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        onSearchChange={(query) => {
          setSearchQuery(query);
          if (activeTab !== 'catalog') setActiveTab('catalog');
        }}
      />

      {/* --- Main Contents Stack --- */}
      <main className="flex-grow">
        
        {/* VIEW A: FURNITURE CATALOGUE */}
        {activeTab === 'catalog' && (
          <div id="catalog-section">
            
            {/* HERO PROMOTIONAL BANNER */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF9F6] via-[#F2EDE2] to-[#EADEC9]/30 py-16 sm:py-24 border-b border-[#EADEC9]/40">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(140,93,69,0.06),transparent)]"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Banner Text details */}
                <div className="md:col-span-7 space-y-6 sm:space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#8C5D45]/30 bg-[#8C5D45]/5 text-[#8C5D45] text-[10px] font-mono tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-[#8C5D45]" /> Коллаборация Скандинавия & Япония
                  </div>
                  
                  <div className="space-y-4">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold tracking-tight leading-tight text-[#1A1A17]">
                      Чистота линий. <br />
                      <span className="text-[#8C5D45]">Теплота дерева.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-[#1A1A17]/70 max-w-xl leading-relaxed">
                      Представляем лимитированную коллекцию мебели KÄLLA. Мы объединили утонченный функциональный нордический дизайн и японскую философию бережного минимализма. С любовью к материалу, от союза ремесленников.
                    </p>
                  </div>

                  {/* Highlights Bullet-strip */}
                  <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-xs text-[#1A1A17]/80 font-mono tracking-wide uppercase">
                    <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#8C5D45]" /> Массив ясеня и ореха</span>
                    <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#8C5D45]" /> Ручная сборка деталей</span>
                    <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#8C5D45]" /> Доставка по всей Украине</span>
                  </div>

                  <div className="flex gap-4 pt-1">
                    <button
                      id="hero-explore-btn"
                      onClick={() => {
                        const target = document.getElementById('furniture-grid-anchor');
                        target?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-[#1A1A17] hover:bg-[#8C5D45] text-[#FAF9F6] px-6 py-3.5 rounded-xl text-xs uppercase font-medium tracking-wider transition-all flex items-center gap-2 shadow-md active:scale-98"
                    >
                      Смотреть каталог
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    
                    {orders.length > 0 && (
                      <button
                        id="hero-track-btn"
                        onClick={() => setActiveTab('history')}
                        className="bg-transparent text-[#1A1A17] border border-[#EADEC9] hover:border-[#1A1A17] px-5 py-3.5 rounded-xl text-xs uppercase font-medium tracking-wider transition-all"
                      >
                        Отследить заказ ({orders.length})
                      </button>
                    )}
                  </div>
                </div>

                {/* Banner Right: Premium image frame */}
                <div className="md:col-span-5 relative mt-4 md:mt-0 flex justify-center">
                  <div className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden border border-[#EADEC9]/40 shadow-2xl group bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
                      alt="Premium Japandi Living scene"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 h-96"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>
                    <div className="absolute bottom-5 left-5 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#EADEC9]">Кресло Astrid Bouclé</span>
                      <p className="text-sm font-serif font-semibold text-white mt-0.5">Лимитированная серия, 2026</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT CATALOG GRID & FILTER CONTROL ANCHOR */}
            <section id="furniture-grid-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              
              {/* Category label / Results counts header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-8 pb-4 border-b border-[#EADEC9]/20">
                <div>
                  <h2 className="text-2xl font-serif text-[#1A1A17] font-semibold tracking-tight">
                    {selectedCategory === 'all' ? 'Вся коллекция изделий' : `Коллекция: ${PRODUCTS.find(p => p.category === selectedCategory)?.category || 'Категория'}`}
                  </h2>
                  <p className="text-xs text-[#1A1A17]/45 tracking-wide mt-1 uppercase font-mono">
                    Найдено: <span className="text-[#8C5D45] font-bold">{filteredProducts.length}</span> уникальных моделей
                  </p>
                </div>

                {/* Optional category pills inside Grid header */}
                <div className="flex gap-2 text-xs font-mono text-[#1A1A17]/65">
                  <span className="hover:underline cursor-pointer" onClick={() => setSelectedCategory('all')}>Сбросить фильтры</span>
                </div>
              </div>

              {/* Zero products empty query state */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#EADEC9]/20 p-12 text-center max-w-lg mx-auto shadow-xs">
                  <AlertCircle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                  <h3 className="font-serif text-lg font-bold text-[#1A1A17] mb-1">Ничего не найдено</h3>
                  <p className="text-xs text-[#1A1A17]/55 mb-6">
                    Мы не смогли найти товары, соответствующие вашему критерию "{searchQuery}". Попробуйте изменить формулировку запроса или сбросить фильтры категорий.
                  </p>
                  <button
                    id="reset-search-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="px-4 py-2 border border-[#8C5D45] text-[#8C5D45] hover:bg-[#8C5D45] hover:text-white rounded-xl text-xs font-medium uppercase tracking-wider transition-all"
                  >
                    Сбросить поиск и фильтры
                  </button>
                </div>
              ) : (
                /* Products Grid list */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={(p) => setSelectedProduct(p)}
                      onAddToCart={(p, color) => handleAddToCart(p, color, 1)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* VIEW B: CHECKOUT PIPELINE */}
        {activeTab === 'checkout' && (
          <div className="bg-gradient-to-b from-white via-[#FAF9F6] to-white py-6">
            <CheckoutForm
              cartItems={cart}
              appliedPromo={promoCode}
              discountPct={discountPct}
              onBack={() => {
                setActiveTab('catalog');
                window.scrollTo({ top: 380, behavior: 'instant' });
              }}
              onPaymentSuccess={handlePaymentSuccess}
            />
          </div>
        )}

        {/* VIEW C: LOGS / ORDERS HISTORY */}
        {activeTab === 'history' && (
          <div className="bg-white/80 py-6">
            <OrderHistory
              orders={orders}
              onBack={() => {
                setActiveTab('catalog');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              onClearHistory={handleClearHistory}
            />
          </div>
        )}
      </main>

      {/* --- Overlay Modals & Drawers --- */}

      {/* 2. Side Sliding Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* 3. Detailed Product Dialog Screen Sheet */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 4. Global Interactive Notification Toast banner */}
      <div
        id="toast-overlay-panel"
        className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 ${
          showToast ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="bg-[#1A1A17] text-white py-3 px-5 rounded-xl shadow-2xl border border-[#FAF9F6]/10 flex items-center gap-2.5 max-w-sm">
          <div className="w-5 h-5 rounded-full bg-[#8C5D45]/20 text-[#8C5D45] flex items-center justify-center font-bold text-xs">✓</div>
          <p className="text-xs font-mono font-medium tracking-wide">
            {toastMessage}
          </p>
        </div>
      </div>

      {/* --- Global Footer Section --- */}
      <footer id="app-footer" className="bg-[#1A1A17] text-white/90 border-t border-[#EADEC9]/20 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF9F6]/10">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-1.5 text-white">
                <span className="text-xs font-mono tracking-widest text-[#EADEC9] uppercase">STUDIO</span>
                <span className="text-2xl font-serif tracking-tight font-bold text-white">KÄLLA</span>
                <div className="w-1.5 h-1.5 rounded-full bg-[#8C5D45]"></div>
              </div>
              <p className="text-xs leading-relaxed text-[#FAF9F6]/60 max-w-sm">
                Создаем авторские предметы интерьера и мебель на основе натурального дерева, высокопрочных стальных сплавов и итальянского текстиля. Вдохновляемся северной эстетикой и восточной философией ваби-саби.
              </p>
              <div className="flex gap-4 pt-1 text-white/50">
                <a href="#instagram" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram className="w-4.5 h-4.5" /></a>
                <a href="#facebook" className="hover:text-white transition-colors" aria-label="Facebook"><Facebook className="w-4.5 h-4.5" /></a>
              </div>
            </div>

            {/* Quick Navigation Pages Links */}
            <div className="md:col-span-3 space-y-3 text-xs">
              <h4 className="font-serif text-[#EADEC9] font-bold tracking-wider mb-2">Навигация по сайту</h4>
              <ul className="space-y-2 font-mono">
                <li><button onClick={() => { setSelectedCategory('all'); setActiveTab('catalog'); }} className="hover:text-[#EADEC9] transition-colors bg-transparent border-none text-left cursor-pointer">Каталог товаров</button></li>
                <li><button onClick={() => { setSelectedCategory('living'); setActiveTab('catalog'); }} className="hover:text-[#EADEC9] transition-colors bg-transparent border-none text-left cursor-pointer">Гостиная мебель</button></li>
                <li><button onClick={() => { setSelectedCategory('dining'); setActiveTab('catalog'); }} className="hover:text-[#EADEC9] transition-colors bg-transparent border-none text-left cursor-pointer">Столы и стулья</button></li>
                <li><button onClick={() => { setSelectedCategory('bedroom'); setActiveTab('catalog'); }} className="hover:text-[#EADEC9] transition-colors bg-transparent border-none text-left cursor-pointer">Спальная группа</button></li>
                <li><button onClick={() => setActiveTab('history')} className="hover:text-[#EADEC9] transition-colors bg-transparent border-none text-left cursor-pointer">Мои симуляции / Заказы</button></li>
              </ul>
            </div>

            {/* Contact Helper services */}
            <div className="md:col-span-4 space-y-3 text-xs">
              <h4 className="font-serif text-[#EADEC9] font-bold tracking-wider mb-2">Получить консультацию</h4>
              <p className="text-[#FAF9F6]/60 leading-relaxed max-w-xs"> Наша служба поддержки дизайнеров проконсультирует по размерам, цветам дерева под ваш проект.</p>
              <div className="space-y-2 pt-1 font-mono">
                <a href="tel:+380800505152" className="flex items-center gap-2 hover:text-[#EADEC9] transition-colors">
                  <Phone className="w-4 h-4 text-[#8C5D45]" /> +380 (800) 50-51-52
                </a>
                <a href="mailto:design@kalla.ua" className="flex items-center gap-2 hover:text-[#EADEC9] transition-colors">
                  <Mail className="w-4 h-4 text-[#8C5D45]" /> design@kalla.ua
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-widest text-[#FAF9F6]/40 uppercase gap-4">
            <span>&copy; 2026 KÄLLA FURNITURE STUDIO. Все права защищены.</span>
            <div className="flex gap-4">
              <a href="#terms" className="hover:text-white">Конфиденциальность</a>
              <span>|</span>
              <a href="#cookies" className="hover:text-white">Публичная оферта</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
