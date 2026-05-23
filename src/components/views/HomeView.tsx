import React, { useState, useEffect } from 'react';
import { Utensils, ChevronRight, ConciergeBell, Clock, MessageCircle, MapPin, Sparkles, Share2, QrCode, Banknote, CreditCard, Flame, Wine, Facebook, Instagram, Music } from 'lucide-react';
import { useStoreStatus } from '../../hooks/useStoreStatus';
import { HERO_SLIDES, MENU_ITEMS } from '../../data';
import { InfoCard, MobileActionButton, MenuItemCard, MenuItemModal } from '../Shared';
import { QRModal } from '../Modals';

export function HomeView({ setActiveTab, onOpenSchedule, onOpenPaymentQR, onOpenCash, onOpenBankTransfer, addToCart, isSalonMode = false }: { 
  setActiveTab: (tab: 'inicio'|'carta')=>void, 
  onOpenSchedule: () => void, 
  onOpenPaymentQR: () => void,
  onOpenCash: () => void,
  onOpenBankTransfer: () => void,
  addToCart: (i:any, q:number, c:string)=>void,
  isSalonMode?: boolean
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const isOpen = useStoreStatus();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handleWhatsapp = () => {
    window.open('https://wa.me/51936709235?text=Hola,%20quisiera%20reservar%20una%20mesa%20en%20El%20Point%20de%20Chachi', '_blank');
  };

  const handleMap = () => {
    window.open('https://www.google.com/maps/place/El+Point+de+Chachi/@-4.5856462,-81.2664598,20.1z/data=!4m14!1m7!3m6!1s0x90364570f422540d:0xbd77d671a00073b7!2sEl+Point+de+Chachi!8m2!3d-4.5858097!4d-81.2662495!16s%2Fg%2F11sq9v3_23!3m5!1s0x90364570f422540d:0xbd77d671a00073b7!8m2!3d-4.5858097!4d-81.2662495!16s%2Fg%2F11sq9v3_23?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D', '_blank');
  };

  return (
    <>
      <div className="w-full rounded-none md:rounded-3xl overflow-visible md:overflow-hidden md:shadow-2xl relative z-20 mb-8 md:mb-12">
        {/* DESKTOP HERO SLIDER */}
        <div className="hidden md:block relative h-[600px] w-full overflow-hidden bg-brand-black">
          <img 
            key={`desktop-img-${slide.id}`}
            src={slide.image} 
            alt="Hero" 
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent z-10" />
          <div className="absolute inset-0 flex flex-col justify-center px-16 max-w-3xl z-20">
            <h1 
              className="text-8xl font-sans font-black uppercase mb-6 tracking-tighter drop-shadow-lg text-white italic"
            >
              {slide.desktopTitle.split(' ')[0]} <br/> <span className="text-brand-amber">{slide.desktopTitle.split(' ')[1]}</span>
            </h1>
            <p 
              className="text-xl mb-10 leading-relaxed text-white/80 font-medium"
            >
              <Flame className="inline text-brand-amber w-6 h-6 mr-3 -mt-1"/>
              {slide.desktopText}
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab('carta')}
                className="bg-brand-amber hover:bg-brand-yellow text-brand-black px-10 py-5 rounded-full uppercase tracking-widest font-black text-sm transition-all flex items-center shadow-xl shadow-brand-amber/20 active:scale-95"
              >
                EXPLORAR CARTA <ChevronRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={handleWhatsapp}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white px-10 py-5 rounded-full uppercase tracking-widest font-black text-sm transition-all flex items-center shadow-xl active:scale-95"
              >
                RESERVAR MESA
              </button>
            </div>
          </div>
          
          {/* Slider Dots */}
          <div className="absolute bottom-10 left-16 flex gap-3 z-20">
            {HERO_SLIDES.map((s, i) => (
               <button 
                 key={s.id}
                 onClick={() => setCurrentSlide(i)}
                 className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-12 bg-brand-amber' : 'w-4 bg-white/30 hover:bg-white/50'}`} 
               />
            ))}
          </div>
        </div>

        {/* MOBILE HERO SLIDER */}
        <div className="md:hidden relative w-full h-[240px] bg-brand-black">
          <img 
            key={`mobile-img-${slide.id}`}
            src={slide.image} 
            alt="Mobile Hero" 
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-brand-black/50 z-10"/>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center pb-6 z-20">
            <div
              className="text-center px-4"
            >
              <h2 className="text-[48px] font-black text-white drop-shadow-2xl tracking-tighter leading-none uppercase italic">{slide.mobileTitle}</h2>
              <p className="text-base font-black mt-3 text-brand-amber drop-shadow-lg uppercase tracking-[0.3em]">{slide.mobileSubtitle}</p>
            </div>
          </div>
          
          <button 
            onClick={() => setActiveTab('carta')}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-brand-amber text-brand-black font-black text-sm tracking-[0.15em] px-10 py-5 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform z-30 whitespace-nowrap min-w-[220px] uppercase border-2 border-brand-black/10"
          >
             <ConciergeBell className="w-5 h-5 mr-3"/> VER CARTA
          </button>
        </div>
      </div>
      {/* MOBILE INFO SECTION */}
      <div className="md:hidden flex flex-col items-center px-6 text-center mb-12 w-full mx-auto mt-16 relative z-10">
        <div className="w-48 h-48 mb-4 flex items-center justify-center relative">
           <img src="/logo.webp" alt="Logo El Point de Chachi" className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]" />
        </div>
        
        {isOpen ? (
          <div className="bg-brand-amber/20 text-brand-amber font-black tracking-widest text-[10px] px-5 py-2 rounded-full mb-5 flex items-center gap-2 border border-brand-amber/20 z-10 relative backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-brand-amber"/> ESTAMOS ATENDIENDO
          </div>
        ) : (
          <div className="bg-white/10 text-white/50 font-black tracking-widest text-[10px] px-5 py-2 rounded-full mb-5 border border-white/10 z-10 relative backdrop-blur-sm">
            CERRADO POR AHORA
          </div>
        )}
        
        <h1 className="text-5xl font-black tracking-tighter mb-4 text-white uppercase italic">EL POINT <span className="text-brand-amber">DE CHACHI</span></h1>
        
        <div className="flex items-center w-full justify-center gap-4 mb-10 opacity-30 px-4">
           <div className="h-px bg-white flex-1"/>
           <span className="text-[10px] font-black tracking-[0.3em] text-white uppercase">Cevichería • Brasas • Talara</span>
           <div className="h-px bg-white flex-1"/>
        </div>

        <div className="flex justify-center gap-6 w-full mb-10 px-2">
          <MobileActionButton icon={<Clock className="w-6 h-6"/>} label="HORARIOS" onClick={onOpenSchedule} />
          <MobileActionButton icon={<Wine className="w-6 h-6"/>} label="RESERVAS" active onClick={handleWhatsapp} />
          <MobileActionButton icon={<MapPin className="w-6 h-6"/>} label="UBICACIÓN" onClick={handleMap} />
        </div>

        <div className="flex items-center justify-center gap-3 mb-10 text-brand-black font-black text-sm shadow-xl bg-brand-amber py-4 px-8 rounded-3xl border border-white/10">
           <MapPin className="w-5 h-5 text-brand-black" />
           <span className="uppercase tracking-tight">Aproviser Primera Etapa F-21 • Talara</span>
        </div>

        <div className="text-center px-4 text-white/80 text-[15px] leading-relaxed mb-12">
          <p className="italic font-medium mb-10">
             "¡Descubre el secreto de nuestros platos! Un sabor que trasciende generaciones en el corazón de Talara."
          </p>

          <div className="pt-10 border-t border-white/10">
            <h3 className="text-[10px] font-black tracking-[0.3em] text-brand-amber uppercase mb-6">Sedes Talara</h3>
            <div className="flex flex-col gap-2 text-[10px] font-bold uppercase mb-8">
               <p>• Aproviser Primera Etapa F-21</p>
            </div>
            <h3 className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase mb-6">Medios de Pago</h3>
            <div className="grid grid-cols-2 gap-3">
               <button 
                onClick={onOpenPaymentQR}
                className="bg-brand-amber p-5 rounded-3xl flex flex-col items-center gap-3 transition-all border border-brand-black/10 shadow-lg"
               >
                  <QrCode className="w-6 h-6 text-brand-black" />
                  <span className="text-[9px] font-black text-brand-black tracking-widest uppercase">Digital</span>
               </button>
               <button 
                onClick={onOpenCash}
                className="bg-brand-amber p-5 rounded-3xl flex flex-col items-center gap-3 transition-all border border-brand-black/10 shadow-lg"
               >
                  <Banknote className="w-6 h-6 text-brand-black" />
                  <span className="text-[9px] font-black text-brand-black tracking-widest uppercase">Efectivo</span>
               </button>
               <button 
                  onClick={onOpenBankTransfer}
                  style={{ display: 'none' }}
                  className="bg-brand-amber p-5 rounded-3xl flex flex-col items-center gap-3 transition-all border border-brand-black/10 shadow-lg"
               >

               </button>
            </div>
          </div>
        </div>
      </div>
      


      {/* DESKTOP INFO CARDS */}
      <div className="hidden md:grid grid-cols-3 gap-10 mb-24 px-0">
         <InfoCard icon={<Clock className="text-brand-amber w-8 h-8"/>} title="Tradición en Talara" subtitle={isOpen ? "ABIERTO AHORA" : "CONSULTA HORARIOS"} onClick={onOpenSchedule} />
         <InfoCard icon={<MessageCircle className="text-brand-amber w-8 h-8"/>} title="Delivery & Reservas" subtitle="936-709-235" onClick={handleWhatsapp} />
         <InfoCard icon={<MapPin className="text-brand-amber w-8 h-8"/>} title="Ubícanos" subtitle="APROVISER PRIMERA ETAPA F-21 • TALARA" onClick={handleMap} />
      </div>

      {/* DESKTOP PAYMENT METHODS */}
      <div className="hidden md:flex flex-col items-center mb-24 px-0">
          <h3 className="text-[11px] font-black tracking-[0.5em] text-white/30 uppercase mb-10">Experiencia de Pago Digital & Física</h3>
          <div className="flex gap-10">
            <button 
              onClick={onOpenPaymentQR}
              className="bg-brand-amber p-10 rounded-[40px] flex items-center gap-6 hover:bg-brand-yellow transition-all border border-brand-black/10 shadow-xl group w-[300px]"
            >
              <div className="p-5 bg-brand-black rounded-3xl text-brand-amber shadow-md">
                <QrCode className="w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="font-black text-xl text-brand-black tracking-tight">Cero Contacto</p>
                <p className="text-[11px] text-brand-black/40 font-black uppercase tracking-widest mt-1">Yape / Plin</p>
              </div>
            </button>
            <button 
              onClick={onOpenCash}
              className="bg-brand-amber p-10 rounded-[40px] flex items-center gap-6 hover:bg-brand-yellow transition-all border border-brand-black/10 shadow-xl group w-[300px]"
            >
              <div className="p-5 bg-brand-black rounded-3xl text-brand-amber shadow-md">
                <Banknote className="w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="font-black text-xl text-brand-black tracking-tight">Efectivo</p>
                <p className="text-[11px] text-brand-black/40 font-black uppercase tracking-widest mt-1">Soles</p>
              </div>
            </button>
            <button 
              onClick={onOpenBankTransfer}
              style={{ display: 'none' }}
              className="bg-brand-amber p-10 rounded-[40px] flex items-center gap-6 hover:bg-brand-yellow transition-all border border-brand-black/10 shadow-xl group w-[300px]"
            >
              <div className="p-5 bg-brand-black rounded-3xl text-brand-amber shadow-md">
                <CreditCard className="w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="font-black text-xl text-brand-black tracking-tight">Bancario</p>
                <p className="text-[11px] text-brand-black/40 font-black uppercase tracking-widest mt-1">Transferencias</p>
              </div>
            </button>
          </div>
      </div>

      {/* SOCIAL MEDIA SECTION */}
      <div className="px-4 md:px-0 mb-16 md:mb-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[60px] p-10 md:p-20 border-[8px] border-brand-amber shadow-2xl relative overflow-hidden group">
          {/* Decorative Corner */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red rotate-45 z-0" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="bg-brand-red text-white px-8 py-3 rounded-full font-black text-sm tracking-[0.3em] mb-8 animate-pulse shadow-xl uppercase italic">
              ¡SÍGUENOS Y GANA!
            </div>
            
            <h3 className="text-4xl md:text-6xl font-black text-brand-black mb-6 uppercase tracking-tighter italic leading-none">
              ¿Quieres una <span className="text-brand-red">Cortesía?</span>
            </h3>
            
            <div className="bg-brand-amber/10 p-8 md:p-10 rounded-[40px] mb-10 border-2 border-brand-amber/20 w-full max-w-lg">
                <p className="text-2xl md:text-4xl font-black text-brand-red uppercase leading-tight tracking-tight italic">
                  ¡Cortesía de la casa!
                </p>
                <p className="mt-6 text-[10px] md:text-xs font-black text-brand-black/40 uppercase tracking-[0.2em]">
                  * Válido mostrando que nos sigues en nuestras redes sociales
                </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 md:gap-16 w-full max-w-sm mx-auto">
              <a 
                href="https://web.facebook.com/p/El-Point-de-Chachi-100067568962338/?locale=es_LA&_rdc=1&_rdr#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group/icon"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 bg-brand-black rounded-[32px] flex items-center justify-center text-white group-hover/icon:bg-[#1877F2] transition-all duration-500 shadow-2xl group-hover/icon:scale-110 group-hover/icon:-rotate-6">
                  <Facebook className="w-8 h-8 md:w-12 md:h-12" />
                </div>
                <span className="text-[10px] md:text-[11px] font-black tracking-[0.2em] text-brand-black/40 group-hover/icon:text-brand-black uppercase italic">Facebook</span>
              </a>
              
              <a 
                href="https://www.tiktok.com/@restobar_pointdechachi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group/icon"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 bg-brand-black rounded-[32px] flex items-center justify-center text-white group-hover/icon:bg-black group-hover/icon:shadow-[4px_4px_0_#25F4EE,-4px_-4px_0_#FE2C55] transition-all duration-500 shadow-2xl group-hover/icon:scale-110 group-hover/icon:rotate-6">
                  <Music className="w-8 h-8 md:w-12 md:h-12" />
                </div>
                <span className="text-[10px] md:text-[11px] font-black tracking-[0.2em] text-brand-black/40 group-hover/icon:text-brand-black uppercase italic">TikTok</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SHARE SECTION */}
      <div className="px-4 md:px-0 mb-16 md:mb-24">
        <div className="bg-brand-black p-10 md:p-20 rounded-[60px] max-w-4xl mx-auto flex flex-col items-center text-center shadow-3xl relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none text-white overflow-hidden">
             <Wine className="w-64 h-64 rotate-12"/>
          </div>
          <h3 className="text-3xl md:text-5xl font-black mb-5 relative z-10 text-white uppercase tracking-tighter italic">¿Ganas de <span className="text-brand-amber">El Point de Chachi</span>?</h3>
          <p className="text-white/60 mb-10 relative z-10 max-w-lg mx-auto text-lg">Comparte la sazón que Talara prefiere con tus amigos y familia.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full relative z-10 max-w-md mx-auto">
            <button 
               onClick={() => {
                  if (navigator.share) {
                     navigator.share({ title: "El Point de Chachi", url: window.location.href });
                  } else {
                     handleWhatsapp();
                  }
               }}
               className="w-full sm:flex-1 bg-brand-amber hover:bg-brand-yellow transition-all text-brand-black font-black py-5 px-8 rounded-full flex items-center justify-center gap-3 shadow-2xl shadow-brand-amber/20 uppercase tracking-[0.2em] text-sm active:scale-95"
            >
              <Share2 className="w-5 h-5"/> COMPARTIR
            </button>
            <button 
              onClick={() => setShowQRModal(true)}
              className="w-full sm:flex-1 bg-white/5 hover:bg-white/10 border border-white/20 transition-all text-white font-black py-5 px-8 rounded-full flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-sm active:scale-95"
            >
              <QrCode className="w-5 h-5"/> QR APP
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE FOOTER */}
      <footer className="md:hidden flex flex-col items-center justify-center py-12 pb-16 text-[10px] font-black text-white/20 tracking-[0.5em] uppercase text-center px-4">
        <p className="mb-3">© 2026 EL POINT DE CHACHI | TALARA</p>
        <p className="opacity-50 tracking-[0.2em]">Crafted by Manguito Labs</p>
      </footer>

      {selectedItem && (
        <MenuItemModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
          onAdd={(q, c) => addToCart(selectedItem, q, c)} 
          isSalonMode={isSalonMode}
          showImage={true}
        />
      )}
      {showQRModal && (
        <QRModal onClose={() => setShowQRModal(false)} />
      )}
    </>
  )
}
