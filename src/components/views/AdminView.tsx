import React, { useState } from 'react';
import { 
  User, LogOut, LayoutDashboard, Utensils, Settings, Sparkles, 
  Plus, Pencil, Trash2, Save, X, Phone, Image as ImageIcon, 
  ChevronRight, CheckCircle2, AlertCircle, TrendingUp,
  ShoppingBag, Users, DollarSign, Power, Award, Star, Instagram, Facebook, Gift
} from 'lucide-react';
import { MENU_ITEMS, CATEGORIES, HERO_SLIDES } from '../../data';
import { AddDishModal } from '../Modals';
import { MenuItem } from '../../types';

export function AdminView({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'menu' | 'loyalty' | 'cms' | 'config'>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAddDishModalOpen, setIsAddDishModalOpen] = useState(false);
  
  // Local states for management (Demo)
  const [items, setItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [slides, setSlides] = useState(HERO_SLIDES);
  const [whatsapp, setWhatsapp] = useState('936 709 235');
  const [isStoreOpen, setIsStoreOpen] = useState(true);

  // Loyalty Config State
  const [loyaltyConfig, setLoyaltyConfig] = useState({
    stampsToReward: 10,
    rewardName: "Ceviche Familiar Especial",
    minPurchaseForStamp: 50,
    pointsPerSol: 10,
    silverThreshold: 2000,
    goldThreshold: 5000
  });

  const getCategoryLabel = (id: string) => {
    return CATEGORIES.find(c => c.id === id)?.label || id;
  };

  const menuItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'menu', label: 'CARTA/MENÚ', icon: Utensils },
    { id: 'loyalty', label: 'FIDELIDAD', icon: Award },
    { id: 'cms', label: 'GESTIÓN WEB', icon: Sparkles },
    { id: 'config', label: 'AJUSTES', icon: Settings },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-brand-cream-light text-brand-black overflow-hidden font-sans">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-[100] bg-brand-black px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 bg-white/10 rounded-xl"
        >
          <LayoutDashboard className="w-6 h-6 text-brand-amber" />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-sm font-black tracking-tighter text-white uppercase italic">CHACHI'S ADMIN</h2>
          <div className={`w-1.5 h-1.5 rounded-full ${isStoreOpen ? 'bg-green-400' : 'bg-red-400'}`} />
        </div>
        <button onClick={onLogout} className="p-2 text-white/40">
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Content */}
      <aside 
        className={`fixed md:sticky top-0 left-0 bottom-0 z-[300] w-[280px] md:w-72 bg-brand-black flex flex-col transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="p-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-brand-amber rounded-2xl flex items-center justify-center shadow-lg shrink-0">
               <User className="text-brand-black w-7 h-7" />
            </div>
            <div>
               <h2 className="text-lg font-black tracking-tighter truncate leading-none mb-1 text-white uppercase italic">CHACHI'S</h2>
               <p className="text-[10px] font-black text-brand-amber tracking-widest uppercase opacity-80">Panel de Control</p>
            </div>
          </div>

          <nav className="space-y-3">
            {menuItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-4 px-6 py-5 rounded-[24px] w-full font-black text-[10px] tracking-widest transition-all uppercase ${
                  activeTab === tab.id 
                    ? 'bg-brand-amber text-brand-black shadow-xl shadow-brand-amber/20' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-5 h-5" /> {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-white/5">
          <div className="bg-white/5 rounded-[2rem] p-5 mb-8">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2 text-center">Soporte Chachi's</p>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-white/60 italic">
               +51 936 709 235
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-4 px-6 py-5 rounded-[24px] w-full font-black text-[10px] tracking-widest text-red-500 hover:text-red-400 transition-all uppercase"
          >
            <LogOut className="w-5 h-5" /> CERRAR SESIÓN
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 h-screen overflow-y-auto no-scrollbar py-4 md:py-12 px-4 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
            
            {/* 1. DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Ventas de Hoy', value: 'S/ 2,450', icon: DollarSign, trend: '+12%', color: 'text-green-500' },
                    { label: 'Pedidos Activos', value: '18', icon: ShoppingBag, color: 'text-brand-black' },
                    { label: 'Nuevos Clientes', value: '45', icon: Users, color: 'text-brand-black' },
                    { label: 'Puntuación', value: '4.8', icon: TrendingUp, color: 'text-brand-black' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-brand-amber/10 p-6 md:p-8 rounded-[32px] shadow-sm border border-brand-amber/20">
                      <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-2xl bg-white ${stat.color}`}>
                          <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        {stat.trend && <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg">{stat.trend}</span>}
                      </div>
                      <p className="text-[10px] font-black text-brand-black/30 tracking-widest uppercase mb-2">{stat.label}</p>
                      <p className="text-xl md:text-3xl font-black tracking-tight text-brand-black">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Order Status */}
                  <div className="lg:col-span-2 bg-brand-amber/5 rounded-[40px] p-8 md:p-10 shadow-sm border border-brand-amber/20">
                     <div className="flex justify-between items-center mb-8">
                        <h3 className="text-2xl font-black flex items-center gap-3 text-brand-black uppercase tracking-tight italic">
                           <CheckCircle2 className="text-brand-black w-7 h-7" /> Pedidos Recientes
                        </h3>
                     </div>
                     <div className="space-y-4">
                        {[
                          { id: '#MN-921', client: 'Maria Garcia', total: 'S/ 85.50', status: 'En Cocina' },
                          { id: '#MN-920', client: 'Roberto Ruiz', total: 'S/ 120.00', status: 'En Reparto' },
                          { id: '#MN-919', client: 'Elena Torres', total: 'S/ 45.00', status: 'Entregado' },
                        ].map((order, i) => (
                          <div key={i} className="flex items-center justify-between p-5 bg-white rounded-3xl border border-brand-amber/10 hover:border-brand-amber transition-all cursor-pointer group">
                             <div className="flex items-center gap-6">
                                <div className="text-[10px] font-black text-brand-black/20 tracking-widest uppercase">{order.id}</div>
                                <div>
                                   <p className="font-black text-brand-black leading-none mb-1 group-hover:text-brand-black transition-colors uppercase italic">{order.client}</p>
                                   <p className="text-[10px] text-brand-black/40 font-black uppercase tracking-tight">Total: {order.total}</p>
                                </div>
                             </div>
                             <span className={`text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-sm ${
                                order.status === 'Entregado' ? 'bg-green-500 text-white' : 'bg-brand-black text-white'
                             }`}>
                                {order.status}
                             </span>
                          </div>
                        ))}
                     </div>
                  </div>
                  {/* Quick toggle */}
                  <div className="bg-brand-black rounded-[40px] p-10 flex flex-col justify-center items-center text-center relative overflow-hidden shadow-2xl">
                      <div className={`relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-all ${isStoreOpen ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                         <Power className="w-10 h-10" />
                      </div>
                      <h3 className="relative z-10 text-2xl font-black mb-3 leading-tight text-white uppercase italic tracking-tight">Estado Local</h3>
                      <p className="relative z-10 text-[11px] text-white/40 mb-10 font-bold px-4 uppercase tracking-widest leading-relaxed">Pausar o activar la recepción de pedidos en tiempo real.</p>
                      <button 
                        onClick={() => setIsStoreOpen(!isStoreOpen)}
                        className={`relative z-10 w-full py-5 rounded-2xl font-black text-xs tracking-widest transition-all uppercase ${isStoreOpen ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-brand-amber text-brand-black shadow-xl shadow-brand-amber/20'}`}
                      >
                        {isStoreOpen ? 'CERRAR LOCAL' : 'ABRIR LOCAL'}
                      </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. MENU MANAGEMENT */}
            {activeTab === 'menu' && (
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-center bg-brand-amber/5 p-8 md:p-10 rounded-[40px] shadow-sm border border-brand-amber/20 gap-6">
                   <div className="text-center md:text-left">
                      <h3 className="text-3xl font-black tracking-tighter text-brand-black uppercase italic">Gestión de Carta</h3>
                      <p className="text-xs text-brand-black/40 font-bold uppercase tracking-widest mt-1">Catálogo actual: {items.length} platos de nuestra carta</p>
                   </div>
                   <button 
                     onClick={() => setIsAddDishModalOpen(true)}
                     className="bg-brand-black hover:bg-brand-black/90 text-white w-full md:w-auto px-10 py-5 rounded-[24px] shadow-xl shadow-brand-black/10 transition-all font-black text-xs tracking-[0.2em] flex items-center justify-center gap-3 uppercase"
                   >
                      <Plus className="w-6 h-6" /> AGREGAR PLATO
                   </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-[32px] flex items-center gap-5 group border border-brand-amber/20 hover:border-brand-amber hover:shadow-lg transition-all">
                      <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden relative shadow-inner bg-brand-amber/10">
                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <div className="text-[9px] font-black text-brand-black/40 uppercase tracking-widest mb-1.5 truncate italic">{getCategoryLabel(item.categoryId)}</div>
                        <h4 className="font-black text-brand-black leading-tight mb-2 truncate uppercase text-sm tracking-tight italic">{item.title}</h4>
                        <p className="text-brand-black font-black text-base">S/ {item.price}</p>
                      </div>
                      <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-3 bg-brand-amber/10 hover:bg-brand-amber hover:text-brand-black rounded-xl text-brand-black/30 transition-all shadow-sm">
                            <Pencil className="w-4 h-4" />
                         </button>
                         <button className="p-3 bg-red-50 hover:bg-red-500 hover:text-white rounded-xl text-red-500 transition-all shadow-sm">
                            <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. LOYALTY MANAGEMENT */}
            {activeTab === 'loyalty' && (
               <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-brand-amber/5 p-10 rounded-[40px] shadow-sm border border-brand-amber/20">
                        <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-brand-black uppercase tracking-tight italic">
                           <Award className="text-brand-black w-8 h-8" /> Tarjeta de Sellos Digital
                        </h3>
                        <div className="space-y-8">
                           <div className="space-y-3">
                              <label className="text-[10px] font-black text-brand-black/30 tracking-widest uppercase">Target de Sellos</label>
                              <div className="flex items-center gap-4">
                                 <input 
                                   type="number" 
                                   className="w-full bg-white border border-brand-amber/20 rounded-[20px] px-8 py-5 text-lg font-black text-brand-black outline-none focus:ring-4 focus:ring-brand-amber/20 transition-all shadow-inner"
                                   value={loyaltyConfig.stampsToReward}
                                   onChange={(e) => setLoyaltyConfig({...loyaltyConfig, stampsToReward: parseInt(e.target.value)})}
                                 />
                                 <Gift className="w-10 h-10 text-brand-black opacity-20 shrink-0" />
                              </div>
                           </div>
                           <div className="space-y-3">
                              <label className="text-[10px] font-black text-brand-black/30 tracking-widest uppercase">Combo Chachi de Regalo</label>
                              <input 
                                className="w-full bg-white border border-brand-amber/20 rounded-[20px] px-8 py-5 text-sm font-black text-brand-black outline-none focus:ring-4 focus:ring-brand-amber/20 transition-all uppercase italic shadow-inner"
                                value={loyaltyConfig.rewardName}
                                onChange={(e) => setLoyaltyConfig({...loyaltyConfig, rewardName: e.target.value})}
                              />
                           </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                       <div className="bg-brand-amber/5 p-10 rounded-[40px] shadow-sm border border-brand-amber/20">
                          <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-brand-black uppercase tracking-tight italic">
                              <Star className="text-brand-black w-8 h-8" /> Puntos & Rangos
                          </h3>
                          <div className="space-y-8">
                             <div className="flex gap-6">
                                <div className="space-y-3 flex-1">
                                   <label className="text-[10px] font-black text-brand-black/30 tracking-widest uppercase">Meta Plata</label>
                                   <input 
                                     type="number"
                                     className="w-full bg-white border border-brand-amber/20 rounded-[20px] px-6 py-4 text-base font-black text-brand-black outline-none shadow-inner"
                                     value={loyaltyConfig.silverThreshold}
                                     onChange={(e) => setLoyaltyConfig({...loyaltyConfig, silverThreshold: parseInt(e.target.value)})}
                                   />
                                </div>
                                <div className="space-y-3 flex-1">
                                   <label className="text-[10px] font-black text-brand-black/30 tracking-widest uppercase">Meta Oro</label>
                                   <input 
                                     type="number"
                                     className="w-full bg-white border border-brand-amber/20 rounded-[20px] px-6 py-4 text-base font-black text-brand-black outline-none shadow-inner"
                                     value={loyaltyConfig.goldThreshold}
                                     onChange={(e) => setLoyaltyConfig({...loyaltyConfig, goldThreshold: parseInt(e.target.value)})}
                                   />
                                </div>
                             </div>
                          </div>
                       </div>
                       <button className="w-full bg-brand-black hover:bg-brand-black/90 text-white py-6 rounded-[32px] font-black text-xs tracking-[.3em] uppercase shadow-xl transition-all">
                          ACTUALIZAR ESTRATEGIA VIP
                       </button>
                    </div>
                  </div>
               </div>
            )}

            {/* 4. CMS MANAGEMENT */}
            {activeTab === 'cms' && (
              <div className="space-y-10">
                <div className="bg-brand-amber/5 p-8 md:p-12 rounded-[40px] shadow-sm border border-brand-amber/20">
                   <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-10 flex items-center gap-4 text-brand-black uppercase italic">
                      <ImageIcon className="text-brand-black w-8 h-8" /> Vitrina de Portada
                   </h3>
                   <div className="space-y-8">
                      {slides.map((slide, i) => (
                        <div key={slide.id} className="p-8 bg-white rounded-[32px] border border-brand-amber/20 space-y-6 relative overflow-hidden group">
                           <div className="flex justify-between items-center relative z-10">
                              <span className="text-[10px] font-black text-brand-black/20 uppercase tracking-[0.4em]">Billboard #{i+1}</span>
                              <div className="flex gap-4">
                                <button className="p-3 bg-brand-amber/10 rounded-xl text-brand-black/30 hover:text-brand-black shadow-sm transition-all"><Pencil className="w-5 h-5" /></button>
                              </div>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                              <div className="space-y-3">
                                 <label className="text-[10px] font-black text-brand-black/20 tracking-widest uppercase">Header Principal</label>
                                 <input 
                                    className="w-full bg-brand-amber/5 border border-brand-amber/10 rounded-2xl px-6 py-4 text-sm font-black text-brand-black outline-none focus:ring-4 focus:ring-brand-amber/10 transition-all uppercase italic"
                                    value={slide.desktopTitle}
                                    onChange={(e) => {
                                      const newSlides = [...slides];
                                      newSlides[i].desktopTitle = e.target.value;
                                      setSlides(newSlides);
                                    }}
                                 />
                              </div>
                              <div className="space-y-3">
                                 <label className="text-[10px] font-black text-brand-black/20 tracking-widest uppercase">Mensaje de Seducción</label>
                                 <textarea 
                                    className="w-full bg-brand-amber/5 border border-brand-amber/10 rounded-2xl px-6 py-4 text-[13px] font-bold text-brand-black/60 outline-none focus:ring-4 focus:ring-brand-amber/10 transition-all h-24 resize-none leading-relaxed italic"
                                    value={slide.desktopText}
                                    onChange={(e) => {
                                      const newSlides = [...slides];
                                      newSlides[i].desktopText = e.target.value;
                                      setSlides(newSlides);
                                    }}
                                 />
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                      <button className="bg-brand-amber/10 text-brand-black/40 border border-brand-amber/5 py-5 rounded-[24px] font-black text-[11px] tracking-widest uppercase hover:text-brand-black transition-all">
                         DESCARTAR CAMBIOS
                      </button>
                      <button className="bg-brand-black hover:bg-brand-black/90 text-white py-5 rounded-[24px] font-black text-[11px] tracking-widest uppercase shadow-xl transition-all">
                         SINCRONIZAR CON WEB
                      </button>
                   </div>
                </div>
              </div>
            )}

            {/* 5. CONFIGURATION */}
            {activeTab === 'config' && (
              <div className="max-w-2xl mx-auto space-y-8">
                <div className="bg-brand-amber/5 p-10 md:p-12 rounded-[40px] shadow-sm border border-brand-amber/20">
                   <h3 className="text-3xl font-black mb-10 tracking-tight text-brand-black italic uppercase">Ajustes Generales</h3>
                   
                   <div className="space-y-10">
                      <div className="space-y-5">
                         <div className="flex items-center gap-3 mb-2">
                            <Phone className="w-6 h-6 text-green-500" />
                            <label className="text-[11px] font-black text-brand-black/30 tracking-[0.2em] uppercase">WhatsApp Central de Pedidos</label>
                         </div>
                         <div className="flex gap-4">
                            <input 
                               className="flex-1 bg-white border border-brand-amber/20 rounded-2xl px-6 py-5 text-base font-black text-brand-black outline-none shadow-inner"
                               value={whatsapp}
                               onChange={(e) => setWhatsapp(e.target.value)}
                            />
                         </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-brand-amber/10">
                         <div className="space-y-3">
                            <div className="flex items-center gap-3 mb-2">
                               <Instagram className="w-5 h-5 text-brand-black" />
                               <label className="text-[10px] font-black text-brand-black/30 uppercase tracking-widest">Instagram</label>
                            </div>
                            <input className="w-full bg-brand-amber/5 border border-brand-amber/20 rounded-2xl px-6 py-4 text-xs font-black text-brand-black/40" value="@elpointdechachi" readOnly />
                         </div>
                         <div className="space-y-3">
                            <div className="flex items-center gap-3 mb-2">
                               <Facebook className="w-5 h-5 text-brand-black" />
                               <label className="text-[10px] font-black text-brand-black/30 uppercase tracking-widest">Facebook</label>
                            </div>
                            <input className="w-full bg-brand-amber/5 border border-brand-amber/20 rounded-2xl px-6 py-4 text-xs font-black text-brand-black/40" value="/elpointdechachi" readOnly />
                         </div>
                      </div>

                      <button className="w-full bg-brand-black hover:bg-brand-black/90 text-white py-6 rounded-[24px] font-black text-[11px] tracking-[.3em] uppercase shadow-2xl transition-all mt-6">
                         GUARDAR PREFERENCIAS
                      </button>
                   </div>
                </div>

                <div className="p-8 bg-brand-amber/10 rounded-[32px] border border-brand-amber/20 flex items-start gap-6 shadow-sm">
                   <div className="p-3 bg-white rounded-2xl shadow-sm text-brand-black">
                      <AlertCircle className="w-6 h-6 shrink-0" />
                   </div>
                   <div>
                      <h4 className="font-black text-brand-black mb-2 text-base uppercase tracking-tight italic">Seguridad del Panel</h4>
                      <p className="text-[11px] text-brand-black/40 leading-relaxed font-bold uppercase tracking-wide">
                         Cualquier cambio en la configuración se reflejará en tiempo real. 
                      </p>
                   </div>
                </div>
              </div>
            )}

            {isAddDishModalOpen && (
              <AddDishModal 
                onClose={() => setIsAddDishModalOpen(false)} 
                onSave={(newDish) => {
                  setItems([newDish, ...items]);
                  setIsAddDishModalOpen(false);
                }}
                categories={CATEGORIES}
              />
            )}
        </div>
      </main>
    </div>
  );
}
