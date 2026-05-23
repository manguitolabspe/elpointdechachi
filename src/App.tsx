import React, { useState, useEffect } from 'react';
import {
  Home, Utensils, ShoppingCart, User, ChevronRight, Award
} from 'lucide-react';

import { AdminView } from './components/views/AdminView';
import { ClienteView } from './components/views/ClienteView';
import { HomeView } from './components/views/HomeView';
import { MenuView } from './components/views/MenuView';
import { CartView } from './components/views/CartView';
import { QRModal, ScheduleModal, LoginModal, PaymentQRModal, CashModal, BankTransferModal, DeveloperModal } from './components/Modals';
import { CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inicio' | 'carta' | 'pedidos' | 'admin' | 'cliente' | 'vip'>('inicio');
  const isSalonMode = new URLSearchParams(window.location.search).get('modo') === 'salon';
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('chachi_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [userRole, setUserRole] = useState<'guest'| 'cliente' | 'admin'>('guest');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPaymentQROpen, setIsPaymentQROpen] = useState(false);
  const [isCashOpen, setIsCashOpen] = useState(false);
  const [isBankTransferOpen, setIsBankTransferOpen] = useState(false);
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false);

  const [isVipPassPurchased, setIsVipPassPurchased] = useState(false);

  useEffect(() => {
    localStorage.setItem('chachi_cart', JSON.stringify(cart));
  }, [cart]);

  const handleLoginSuccess = (role: 'admin' | 'cliente') => {
    setUserRole(role);
    setActiveTab(role);
    setIsLoginOpen(false);
  };

  const addToCart = (item: any, quantity: number, comment: string, selectedSize?: string) => {
    const finalItem = selectedSize && item.sizes
      ? { 
          ...item, 
          price: item.sizes.find((s: any) => s.name === selectedSize)?.price || item.price, 
          title: `${item.title} (${selectedSize})` 
        } 
      : item;

    setCart(prev => [
      ...prev,
      {
        cartItemId: Math.random().toString(36).substr(2, 9),
        item: finalItem,
        quantity,
        comment,
        selectedSize
      }
    ]);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(c => c.cartItemId !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(c => 
      c.cartItemId === cartItemId ? { ...c, quantity: newQuantity } : c
    ));
  };

  const updateCartComment = (cartItemId: string, newComment: string) => {
    setCart(prev => prev.map(c => 
      c.cartItemId === cartItemId ? { ...c, comment: newComment } : c
    ));
  };

  const totalCartItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalCartPrice = cart.reduce((acc, curr) => acc + (parseFloat(curr.item.price) * curr.quantity), 0);

  const handleTabChange = (tab: typeof activeTab) => {
    if (activeTab === tab) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveTab(tab);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-brand-red text-white font-sans flex flex-col pt-0 md:pt-[88px] pb-24 md:pb-0 overflow-x-hidden">
      
      {/* --- DESKTOP HEADER --- */}
      <header className="hidden md:flex fixed top-0 w-full z-50 bg-brand-black shadow-xl px-8 py-4 justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => handleTabChange('inicio')}>
          <div className="w-20 h-20 flex items-center justify-center shrink-0">
             <img src="/logo.webp" alt="Logo El Point de Chachi" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter leading-none mb-1 text-white uppercase">EL POINT <span className="text-brand-amber">DE CHACHI</span></h1>
            <p className="text-[10px] text-brand-amber font-bold tracking-widest uppercase m-0 leading-none">
              Sabor norteño cevichería y brasas • Talara
            </p>
          </div>
        </div>

        <nav className="flex gap-12 font-bold text-sm tracking-wide">
          <button 
            onClick={() => handleTabChange('inicio')} 
            className={`pb-1 border-b-2 transition-colors ${activeTab === 'inicio' ? 'border-brand-amber text-brand-amber' : 'border-transparent text-white/70 hover:text-white'}`}
          >
            INICIO
          </button>
          <button 
            onClick={() => handleTabChange('carta')} 
            className={`pb-1 border-b-2 transition-colors ${activeTab === 'carta' ? 'border-brand-amber text-brand-amber' : 'border-transparent text-white/70 hover:text-white'}`}
          >
            CARTA
          </button>
          {!isSalonMode && (
            <button 
              onClick={() => handleTabChange('pedidos')} 
              className={`pb-1 border-b-2 transition-colors ${activeTab === 'pedidos' ? 'border-brand-amber text-brand-amber' : 'border-transparent text-white/70 hover:text-white'}`}
            >
              PEDIDOS
            </button>
          )}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleTabChange('carta')} 
            className="border border-brand-amber/30 text-brand-amber font-bold px-6 py-2.5 rounded hover:bg-brand-amber/10 transition-colors flex items-center text-sm tracking-wider uppercase"
          >
            VER MENÚ <ChevronRight className="w-4 h-4 ml-2 text-brand-amber"/>
          </button>
        </div>
      </header>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto md:px-8">
        {activeTab === 'inicio' && (
          <div key="inicio" className="flex flex-col w-full">
            <HomeView 
              setActiveTab={handleTabChange} 
              onOpenSchedule={() => setIsScheduleOpen(true)}
              onOpenPaymentQR={() => setIsPaymentQROpen(true)}
              onOpenCash={() => setIsCashOpen(true)}
              onOpenBankTransfer={() => setIsBankTransferOpen(true)}
              addToCart={addToCart}
              isSalonMode={isSalonMode}
            />
          </div>
        )}
        {activeTab === 'carta' && (
          <div key="carta" className="flex flex-col w-full">
            <MenuView addToCart={addToCart} isSalonMode={isSalonMode} />
          </div>
        )}
        {activeTab === 'admin' && (
          <div key="admin" className="flex flex-col w-full">
            <AdminView onLogout={() => { setUserRole('guest'); handleTabChange('inicio'); }} />
          </div>
        )}
        {activeTab === 'cliente' && (
          <div key="cliente" className="flex flex-col w-full">
            <ClienteView 
              initialTab="perfil" 
              onLogout={() => { setUserRole('guest'); handleTabChange('inicio'); }} 
              isVipPassPurchased={isVipPassPurchased}
              setIsVipPassPurchased={setIsVipPassPurchased}
            />
          </div>
        )}
        {activeTab === 'vip' && (
          <div key="vip" className="flex flex-col w-full">
            <ClienteView 
              initialTab="vip" 
              onLogout={() => { setUserRole('guest'); handleTabChange('inicio'); }} 
              isVipPassPurchased={isVipPassPurchased}
              setIsVipPassPurchased={setIsVipPassPurchased}
            />
          </div>
        )}
        {activeTab === 'pedidos' && (
          <div key="pedidos" className="flex flex-col w-full">
            <CartView 
              cart={cart} 
              onRemove={removeFromCart} 
              onUpdateQuantity={updateCartQuantity} 
              onUpdateComment={updateCartComment} 
              onOrderSuccess={() => setCart([])}
              total={totalCartPrice} 
            />
          </div>
        )}
      </main>

      {/* Floating Cart Button */}
      {!isSalonMode && totalCartItems > 0 && activeTab !== 'pedidos' && (
        <div className="fixed bottom-28 md:bottom-10 right-6 z-40">
          <button
            onClick={() => handleTabChange('pedidos')}
            className="bg-brand-amber text-brand-black p-4 rounded-full shadow-2xl hover:bg-brand-yellow transition-colors flex items-center justify-center relative border-2 border-brand-black/20"
          >
            <ShoppingCart className="w-7 h-7" />
            <div className="absolute -top-2 -right-2 bg-brand-black text-white text-xs font-black w-6 h-6 rounded-full border-2 border-brand-red flex items-center justify-center">
              {totalCartItems}
            </div>
          </button>
        </div>
      )}

      {isScheduleOpen && <ScheduleModal onClose={() => setIsScheduleOpen(false)} />}
      {isLoginOpen && (
        <LoginModal 
          onClose={() => setIsLoginOpen(false)} 
          onLogin={handleLoginSuccess} 
        />
      )}
      {isPaymentQROpen && <PaymentQRModal onClose={() => setIsPaymentQROpen(false)} />}
      {isCashOpen && <CashModal onClose={() => setIsCashOpen(false)} />}
      {isBankTransferOpen && <BankTransferModal onClose={() => setIsBankTransferOpen(false)} />}
      {isDeveloperModalOpen && <DeveloperModal onClose={() => setIsDeveloperModalOpen(false)} />}
      <footer className="w-full flex flex-col items-center justify-center py-12 px-4 text-center mt-auto border-t border-white/5 bg-brand-black/20">
        <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4">© 2026 EL POINT DE CHACHI. TODOS LOS DERECHOS RESERVADOS.</p>
        <button 
          onClick={() => setIsDeveloperModalOpen(true)}
          className="group flex flex-col items-center gap-1 transition-all active:scale-95"
        >
          <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-1">Diseño y Desarrollo</span>
          <span className="text-sm font-black text-white tracking-[0.3em] group-hover:text-brand-amber transition-colors uppercase italic flex items-center gap-2">
            MANGUITO LABS
            <div className="w-2 h-2 bg-brand-amber rounded-full animate-pulse shadow-[0_0_10px_rgba(255,191,0,0.5)]" />
          </span>
        </button>
      </footer>

      {/* --- MOBILE BOTTOM NAV --- */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-brand-black z-40 border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex h-16 relative">
          <button 
            onClick={() => handleTabChange('inicio')}
            className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors relative ${activeTab === 'inicio' ? 'text-brand-amber' : 'text-white'}`}
          >
            <Home className="w-6 h-6"/>
            <span className="text-[10px] font-bold tracking-wider uppercase">Inicio</span>
          </button>
          
          <button 
            onClick={() => handleTabChange('carta')}
            className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors relative ${activeTab === 'carta' ? 'text-brand-amber' : 'text-white'}`}
          >
            <Utensils className="w-6 h-6"/>
            <span className="text-[10px] font-bold tracking-wider uppercase">Carta</span>
          </button>
          
          {!isSalonMode && (
            <button 
              onClick={() => handleTabChange('pedidos')}
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors relative ${activeTab === 'pedidos' ? 'text-brand-amber' : 'text-white'}`}
            >
              <ShoppingCart className="w-6 h-6"/>
              <span className="text-[10px] font-bold tracking-wider uppercase">Pedidos</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
}



// --- COMPONENTS ---



