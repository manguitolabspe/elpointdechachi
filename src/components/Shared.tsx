import React, { useState } from 'react';
import { Star, X, Minus, Plus } from 'lucide-react';

export function MenuItemCard({ item, onClick, isSalonMode = false, showImage = false }: { key?: React.Key | string | number, item: any, onClick?: () => void, isSalonMode?: boolean, showImage?: boolean }) {
  return (
    <div 
      className="bg-brand-amber rounded-3xl overflow-hidden shadow-xl relative border border-white/10 flex flex-col cursor-pointer group min-h-[140px] md:min-h-[180px]"
      onClick={onClick}
    >
       {/* Badge */}
       {item.isTop && (
         <div className="absolute top-3 right-3 bg-brand-black text-white text-[9px] md:text-xs font-black px-3 py-1.5 rounded-xl flex items-center z-10 shadow-lg tracking-wider uppercase border border-brand-amber/20">
           <Star className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 mr-1 fill-current text-brand-amber" /> TOP
         </div>
       )}

       {/* Optional Image Box */}
       {showImage && item.image && (
         <div className="relative w-full h-32 md:h-48 overflow-hidden bg-brand-black shrink-0">
           <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
           <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
         </div>
       )}

       {/* Content Box */}
       <div className="p-5 md:p-7 flex-1 flex flex-col">
          {item.tag && <p className="text-brand-red text-[10px] md:text-[11px] font-black uppercase mb-1.5 md:mb-2 tracking-widest truncate">{item.tag}</p>}
          
          <h3 className="text-sm md:text-xl font-black leading-tight mb-4 flex-1 text-brand-black uppercase italic tracking-tighter">{item.title}</h3>
          
          <div className="flex justify-between items-center mt-auto pt-3 border-t border-brand-black/10">
            <span className="text-brand-black text-sm md:text-2xl font-black italic tracking-tighter">
              {item.sizes ? `Desde S/ ${item.price}` : `S/ ${item.price}`}
            </span>
            {!isSalonMode && (
              <div className="bg-brand-black text-white w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-brand-red transition-colors">
                <Plus className="w-4 h-4 md:w-5 md:h-5" />
              </div>
            )}
          </div>
       </div>
    </div>
  )
}

export function MenuItemModal({ item, onClose, onAdd, isSalonMode = false, showImage = false }: { item: any, onClose: () => void, onAdd: (quantity: number, comment: string, size?: string) => void, isSalonMode?: boolean, showImage?: boolean }) {
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>(item.sizes ? item.sizes[0].name : '');

  const currentPrice = item.sizes 
    ? (item.sizes.find((s: any) => s.name === selectedSize)?.price || item.price)
    : item.price;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-lg bg-brand-amber rounded-[40px] shadow-2xl border border-white/20 overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="bg-brand-black p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-amber" />
            <span className="text-white font-black text-xs uppercase tracking-widest italic">Detalle del Pedido</span>
          </div>
          <button onClick={onClose} className="p-2 text-white/60 hover:text-white transition-colors">
            <X className="w-6 h-6"/>
          </button>
        </div>
        
        {showImage && item.image && (
          <div className="relative h-48 md:h-64 w-full shrink-0 bg-brand-black">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent" />
          </div>
        )}
        
        <div className="p-8 md:p-10 overflow-y-auto no-scrollbar relative z-10 flex-1 bg-brand-amber">
          {item.tag && <p className="text-brand-red text-xs font-black uppercase mb-2 tracking-widest">{item.tag}</p>}
          <div className="flex justify-between items-start mb-4 gap-4">
            <h3 className="text-3xl md:text-4xl font-black leading-tight flex-1 text-brand-black uppercase italic tracking-tighter">{item.title}</h3>
          </div>
          
          <div className="bg-brand-black text-brand-amber px-6 py-2 rounded-2xl font-black text-2xl shadow-lg w-max mb-6 italic tracking-tighter">
            S/ {parseFloat(currentPrice).toFixed(2)}
          </div>

          {/* Selector de Presentación/Tamaño */}
          {item.sizes && (
            <div className="mb-6 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-black/40">Presentación o Tamaño:</span>
              <div className="flex flex-col gap-2">
                {item.sizes.map((s: any) => {
                  const isSelected = selectedSize === s.name;
                  return (
                    <button
                      key={s.name}
                      onClick={() => setSelectedSize(s.name)}
                      className={`w-full px-6 py-4 rounded-2xl text-[11px] font-black tracking-wider uppercase transition-all flex items-center justify-between border shadow-sm ${
                        isSelected 
                          ? 'bg-brand-black text-white border-brand-black' 
                          : 'bg-white/35 text-brand-black hover:bg-white/60 border-brand-black/10'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-brand-amber bg-brand-amber' : 'border-brand-black/35 bg-transparent'}`} />
                        {s.name}
                      </span>
                      <span className={`${isSelected ? 'text-brand-amber' : 'text-brand-black/60'} italic`}>S/ {parseFloat(s.price).toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          <div className="mb-8">
            {(() => {
              const description = item.description;
              let parts = description.split(/[,\+]/).map((p: string) => p.trim()).filter((p: string) => p.length > 0);
              
              if (parts.length > 0) {
                const lastPart = parts[parts.length - 1];
                if (/\s+y\s+/i.test(lastPart)) {
                  const subParts = lastPart.split(/\s+y\s+/i).map(p => p.trim()).filter(p => p.length > 0);
                  parts.pop();
                  parts = [...parts, ...subParts];
                }
              }

              if (parts.length > 2) {
                return (
                  <div className="space-y-3">
                    {parts.map((p: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-3 text-sm md:text-base text-brand-black/70 font-black italic leading-tight">
                        <div className="w-2 h-2 rounded-full bg-brand-red shrink-0 mt-1.5 shadow-sm" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                );
              }

              return (
                <p className="text-sm md:text-xl text-brand-black/70 leading-relaxed font-black italic">
                  {description}
                </p>
              );
            })()}
          </div>

          {!isSalonMode && (
            <>
              <div className="bg-white/30 p-6 rounded-3xl mb-8 border border-white/20 shadow-inner">
                 <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                    <span className="font-black text-xs md:text-sm text-brand-black uppercase tracking-widest shrink-0">Cantidad</span>
                    <div className="flex items-center gap-4 md:gap-6 bg-white rounded-2xl px-4 py-2 border border-brand-black/5 shadow-sm w-full sm:w-auto justify-between sm:justify-start">
                       <button 
                         onClick={() => setQuantity(Math.max(1, quantity - 1))}
                         className="p-1.5 hover:bg-brand-amber/10 text-brand-black rounded-lg transition-colors disabled:opacity-30"
                         disabled={quantity <= 1}
                       >
                         <Minus className="w-5 h-5"/>
                       </button>
                       <span className="font-black text-xl w-6 text-center text-brand-black">{quantity}</span>
                       <button 
                         onClick={() => setQuantity(quantity + 1)}
                         className="p-1.5 hover:bg-brand-amber/10 text-brand-black rounded-lg transition-colors"
                       >
                         <Plus className="w-5 h-5"/>
                       </button>
                     </div>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                     <span className="font-black text-xs md:text-sm text-brand-black uppercase tracking-widest">Nota opcional</span>
                     <textarea 
                       value={comment}
                       onChange={(e) => setComment(e.target.value)}
                       placeholder="Ej: Sin picante..."
                       className="w-full bg-white text-brand-black rounded-2xl p-4 text-sm font-medium resize-none h-24 outline-none focus:ring-4 focus:ring-brand-black/10 border border-brand-black/5 placeholder:text-brand-black/20 shadow-inner"
                     />
                  </div>
              </div>
              
              <button 
                onClick={() => {
                  onAdd(quantity, comment, selectedSize || undefined);
                  onClose();
                }}
                className="w-full bg-brand-black hover:bg-brand-red text-white font-black text-sm md:text-lg px-8 py-5 rounded-[24px] flex items-center justify-center uppercase tracking-[0.1em] transition-all shadow-xl shadow-brand-black/20 italic tracking-tighter"
              >
                Añadir al pedido - S/ {(parseFloat(currentPrice) * quantity).toFixed(2)}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function MobileActionButton({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-2 cursor-pointer" onClick={onClick}>
       <div className={`
         flex items-center justify-center transition-all duration-300
         ${active ? 'bg-brand-amber text-brand-red rounded-2xl w-[70px] h-[70px] shadow-lg shadow-brand-amber/40 relative z-10' : 'bg-brand-red-dark text-white/60 rounded-3xl w-[64px] h-[64px] shadow-sm border border-white/5 hover:opacity-100'}
       `}>
          {icon}
       </div>
       <span className={`text-[9px] font-black tracking-widest uppercase text-center mt-1 ${active ? 'text-brand-amber' : 'text-white/40'}`}>
          {label}
       </span>
    </div>
  );
}

export function InfoCard({ icon, title, subtitle, onClick }: { icon: React.ReactNode, title: string, subtitle: string, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="bg-brand-amber p-10 rounded-[40px] flex flex-col items-center justify-center text-center shadow-xl border border-white/10 hover:bg-brand-yellow transition-all cursor-pointer group"
    >
      <div className="w-16 h-16 rounded-2xl bg-brand-black flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-all shadow-md">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-8 h-8 text-brand-amber' })}
      </div>
      <h3 className="text-xl font-black mb-2 text-brand-black uppercase tracking-tight">{title}</h3>
      <p className="text-sm text-brand-black/60 font-black tracking-widest uppercase">{subtitle}</p>
    </div>
  );
}
