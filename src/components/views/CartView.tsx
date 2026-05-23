import React, { useState } from 'react';
import { 
  ShoppingCart, X, Minus, Plus, Pencil, Trash2, 
  AlertTriangle, Share2, ConciergeBell, Banknote, ChevronRight
} from 'lucide-react';
import { CartItem } from '../../types';

interface CartViewProps {
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, q: number) => void;
  onUpdateComment: (id: string, c: string) => void;
  onOrderSuccess: () => void;
  total: number;
}

export function CartView({ cart, onRemove, onUpdateQuantity, onUpdateComment, onOrderSuccess, total }: CartViewProps) {
  const [step, setStep] = useState<'review' | 'checkout'>('review');
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [itemToEdit, setItemToEdit] = useState<CartItem | null>(null);
  const [editCommentText, setEditCommentText] = useState('');

  // Checkout State
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    type: 'delivery' as 'delivery' | 'pickup',
    payment: 'yape' as 'yape' | 'plin' | 'transfer' | 'cash',
    cashAmount: ''
  });

  const handleOrder = () => {
    if (step === 'review') {
      setStep('checkout');
      window.scrollTo(0, 0);
      return;
    }

    // Format WhatsApp Message
    let message = `*NUEVO PEDIDO - EL POINT DE CHACHI*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `*DATOS DEL CLIENTE*\n`;
    message += `👤 ${customerInfo.name}\n`;
    message += `📞 ${customerInfo.phone}\n`;
    message += `📍 ${customerInfo.type === 'delivery' ? 'DELIVERY' : 'RECOJO EN LOCAL'}\n`;
    if (customerInfo.type === 'delivery') {
      message += `🏠 Dir: ${customerInfo.address}\n`;
    }
    message += `\n*PAGO*\n`;
    message += `💳 ${customerInfo.payment.toUpperCase()}\n`;
    if (customerInfo.payment === 'cash' && customerInfo.cashAmount) {
      message += `💵 Cancela con: S/ ${customerInfo.cashAmount}\n`;
      message += `🪙 Vuelto: S/ ${(parseFloat(customerInfo.cashAmount) - total).toFixed(2)}\n`;
    }
    
    message += `\n*PRODUCTOS*\n`;
    cart.forEach(c => {
      message += `• ${c.quantity}x ${c.item.title} (S/ ${c.item.price})\n`;
      if (c.comment) message += `   _Nota: ${c.comment}_\n`;
    });
    
    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `*TOTAL A PAGAR: S/ ${total.toFixed(2)}*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `_Enviado desde el App de El Point de Chachi_`;
    
    const whatsappUrl = `https://api.whatsapp.com/send?phone=51936709235&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear cart and reset view
    onOrderSuccess();
    setStep('review');
  };

  const isFormValid = customerInfo.name && customerInfo.phone && (customerInfo.type === 'pickup' || customerInfo.address);

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto pb-32">
      {/* Header */}
      <div className="bg-brand-black p-6 rounded-b-[40px] mb-6 border-x border-b border-white/10 shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">
            {step === 'review' ? 'Mi Pedido' : 'Finalizar Pedido'}
          </h2>
          <p className="text-brand-amber text-[8px] font-black tracking-[0.4em] uppercase opacity-60">
            {step === 'review' ? 'Resumen de selección' : 'Ingresa tus datos de entrega'}
          </p>
        </div>
        {step === 'checkout' && (
          <button 
            onClick={() => setStep('review')}
            className="text-[10px] font-black text-white/40 hover:text-white uppercase tracking-widest border-b border-white/10 pb-1 transition-colors"
          >
            Volver
          </button>
        )}
      </div>

      {step === 'review' ? (
        <div className="px-4 space-y-3">
          {cart.length === 0 ? (
            <div className="bg-white/5 rounded-[40px] p-12 flex flex-col items-center text-center border border-white/5">
              <ConciergeBell className="w-12 h-12 text-white/5 mb-4" />
              <h3 className="text-sm font-black text-white/20 uppercase tracking-widest">Carrito vacío</h3>
            </div>
          ) : (
            cart.map((c) => (
              <div key={c.cartItemId} className="bg-white rounded-2xl p-3 flex items-center gap-4 relative shadow-md border border-brand-black/5 group">
                <div className="w-16 h-16 rounded-xl overflow-hidden shadow-inner shrink-0 bg-brand-black/5">
                  <img src={c.item.image} alt={c.item.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-black text-brand-black uppercase italic truncate pr-2">{c.item.title}</h4>
                    <button onClick={() => setItemToDelete(c.cartItemId)} className="text-brand-black/10 hover:text-brand-red transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center bg-brand-black/5 rounded-lg p-0.5 border border-brand-black/5 scale-90 -ml-2">
                      <button onClick={() => {
                        if (c.quantity - 1 <= 0) setItemToDelete(c.cartItemId);
                        else onUpdateQuantity(c.cartItemId, c.quantity - 1);
                      }} className="p-1.5 hover:bg-white rounded-md transition-all"><Minus className="w-3 h-3 text-brand-black"/></button>
                      <span className="text-brand-black font-black px-3 text-xs w-8 text-center">{c.quantity}</span>
                      <button onClick={() => onUpdateQuantity(c.cartItemId, c.quantity + 1)} className="p-1.5 hover:bg-white rounded-md transition-all"><Plus className="w-3 h-3 text-brand-black"/></button>
                    </div>
                    
                    <span className="text-sm font-black text-brand-black">S/ {(parseFloat(c.item.price) * c.quantity).toFixed(2)}</span>
                  </div>

                  <button 
                    onClick={() => { setItemToEdit(c); setEditCommentText(c.comment || ''); }}
                    className={`mt-1 text-[8px] font-black uppercase tracking-widest flex items-center gap-1 transition-all ${c.comment ? 'text-brand-red' : 'text-brand-black/30'}`}
                  >
                    <Pencil className="w-2 h-2" /> {c.comment ? 'Ver nota' : 'Añadir nota'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="px-4 space-y-6">
          {/* PERSONAL INFO */}
          <section className="bg-white rounded-3xl p-6 shadow-xl border border-brand-black/5">
            <h3 className="text-xs font-black text-brand-black/30 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Pencil className="w-3 h-3"/> Mis Datos
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-brand-black uppercase ml-4">Nombre Completo</label>
                <input 
                  type="text" 
                  placeholder="Ej: Juan Pérez"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  className="w-full bg-brand-black/5 rounded-2xl p-4 text-xs font-bold text-brand-black placeholder:text-brand-black/20 outline-none focus:ring-2 focus:ring-brand-amber border border-brand-black/10 focus:bg-white transition-all shadow-inner"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-brand-black uppercase ml-4">Número de WhatsApp</label>
                <input 
                  type="tel" 
                  placeholder="Ej: 936709235"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  className="w-full bg-brand-black/5 rounded-2xl p-4 text-xs font-bold text-brand-black placeholder:text-brand-black/20 outline-none focus:ring-2 focus:ring-brand-amber border border-brand-black/10 focus:bg-white transition-all shadow-inner"
                />
              </div>
            </div>
          </section>

          {/* DELIVERY TYPE */}
          <section className="bg-white rounded-3xl p-6 shadow-xl border border-brand-black/5">
            <h3 className="text-xs font-black text-brand-black/30 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <ShoppingCart className="w-3 h-3"/> Método de Entrega
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button 
                onClick={() => setCustomerInfo({...customerInfo, type: 'delivery'})}
                className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${customerInfo.type === 'delivery' ? 'bg-brand-black text-white shadow-lg ring-4 ring-brand-black/5' : 'bg-brand-black/5 text-brand-black/40 border border-brand-black/10'}`}
              >
                Delivery
              </button>
              <button 
                onClick={() => setCustomerInfo({...customerInfo, type: 'pickup'})}
                className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${customerInfo.type === 'pickup' ? 'bg-brand-black text-white shadow-lg ring-4 ring-brand-black/5' : 'bg-brand-black/5 text-brand-black/40 border border-brand-black/10'}`}
              >
                Recojo
              </button>
            </div>
            
            {customerInfo.type === 'delivery' && (
              <div className="space-y-1">
                <label className="text-[9px] font-black text-brand-black uppercase ml-4">Dirección de Entrega</label>
                <textarea 
                  placeholder="Calle, Mz, Lt, referencia..."
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  className="w-full bg-brand-black/5 rounded-2xl p-4 text-xs font-bold text-brand-black placeholder:text-brand-black/20 outline-none focus:ring-2 focus:ring-brand-amber border border-brand-black/10 h-24 resize-none transition-all shadow-inner focus:bg-white"
                />
              </div>
            )}
          </section>

          {/* PAYMENT METHOD */}
          <section className="bg-white rounded-3xl p-6 shadow-xl border border-brand-black/5 pb-8">
            <h3 className="text-xs font-black text-brand-black/30 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Banknote className="w-3 h-3"/> Forma de Pago
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {['yape', 'plin', 'cash'].map((p) => (
                <button 
                  key={p}
                  onClick={() => setCustomerInfo({...customerInfo, payment: p as any})}
                  className={`py-3 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all border ${customerInfo.payment === p ? 'bg-brand-amber border-brand-black/20 text-brand-black shadow-md ring-4 ring-brand-amber/10' : 'bg-white border-brand-black/5 text-brand-black/40'}`}
                >
                  {p === 'cash' ? '💵 Efectivo' : p === 'transfer' ? '🏦 Transferencia' : p === 'yape' ? '💜 YAPE' : '💙 PLIN'}
                </button>
              ))}
            </div>

            {customerInfo.payment === 'cash' && (
              <div className="bg-brand-amber/10 p-4 rounded-2xl border border-brand-amber/20">
                <p className="text-[10px] font-black text-brand-black/60 uppercase tracking-widest mb-2 text-center">¿Con cuánto cancelarás?</p>
                <input 
                  type="number" 
                  placeholder="Ej: 50.00"
                  value={customerInfo.cashAmount}
                  onChange={(e) => setCustomerInfo({...customerInfo, cashAmount: e.target.value})}
                  className="w-full bg-white rounded-xl p-3 text-center font-black text-brand-black outline-none border border-brand-black/10"
                />
                {customerInfo.cashAmount && !isNaN(parseFloat(customerInfo.cashAmount)) && parseFloat(customerInfo.cashAmount) > total && (
                  <p className="mt-2 text-center text-[10px] font-bold text-brand-red uppercase">Su vuelto: S/ {(parseFloat(customerInfo.cashAmount) - total).toFixed(2)}</p>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-0 w-full px-4 md:px-0 z-40 animate-in fade-in slide-in-from-bottom-5 duration-500">
          <div className="max-w-2xl mx-auto bg-brand-black/95 backdrop-blur-xl rounded-[32px] p-4 pr-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-between border border-white/10 ring-1 ring-white/5">
            <div className="pl-4 border-l-4 border-brand-amber py-1">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-0.5">Total</span>
              <span className="text-2xl font-black text-brand-amber leading-none block">S/ {total.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {step === 'review' ? (
                <button 
                  onClick={handleOrder}
                  className="bg-brand-amber text-brand-black py-4 px-6 md:px-10 rounded-[22px] font-black text-xs md:text-sm uppercase tracking-[0.15em] shadow-xl hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2 italic relative group overflow-hidden"
                >
                  <span className="relative z-10">Continuar</span>
                  <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              ) : (
                <button 
                  disabled={!isFormValid}
                  onClick={handleOrder}
                  className={`py-4 px-6 md:px-10 rounded-[22px] font-black text-xs md:text-sm uppercase tracking-[0.15em] shadow-xl hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2 italic relative group overflow-hidden ${isFormValid ? 'bg-brand-red text-white' : 'bg-white/5 text-white/10 grayscale pointer-events-none'}`}
                >
                  <span className="relative z-10">Enviar Pedido</span>
                  <Share2 className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform" />
                  {isFormValid && <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />}
                </button>
              )}
            </div>
          </div>
        </div>
      )}



      {/* MODALS INSIDE VIEW FOR BETTER UX */}
      {itemToDelete && (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
          <div onClick={() => setItemToDelete(null)} className="absolute inset-0 bg-brand-black/90 backdrop-blur-sm" />
          <div className="relative w-full max-w-sm bg-brand-amber rounded-[40px] p-10 shadow-2xl text-center border border-white/20">
            <div className="w-20 h-20 bg-brand-red text-white rounded-[28px] flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-black mb-2 text-brand-black uppercase tracking-tighter italic">¿Eliminar plato?</h3>
            <p className="text-sm text-brand-black/40 mb-10 font-bold italic">Se quitará de tu pedido actual.</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { onRemove(itemToDelete!); setItemToDelete(null); }}
                className="w-full py-5 rounded-2xl bg-brand-red text-white font-black hover:bg-brand-red/90 transition-all uppercase tracking-widest text-xs shadow-xl"
              >
                Sí, eliminar del pedido
              </button>
              <button 
                onClick={() => setItemToDelete(null)}
                className="w-full py-5 rounded-2xl bg-brand-black/5 text-brand-black/40 font-black hover:bg-brand-black/10 transition-all uppercase tracking-widest text-xs"
              >
                No, mantenerlo
              </button>
            </div>
          </div>
        </div>
      )}

      {itemToEdit && (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
          <div onClick={() => setItemToEdit(null)} className="absolute inset-0 bg-brand-black/90 backdrop-blur-md" />
          <div className="relative w-full max-w-sm bg-white rounded-[40px] p-10 shadow-2xl border border-brand-red/10">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-brand-black uppercase tracking-tighter italic">
              <Pencil className="w-6 h-6 text-brand-red"/> {itemToEdit.comment ? 'Editar Nota' : 'Añadir Nota'}
            </h3>
            <textarea 
              value={editCommentText}
              onChange={(e) => setEditCommentText(e.target.value)}
              placeholder="Ej: Sin cremas, muy crocante..."
              className="w-full bg-brand-black/5 text-brand-black rounded-3xl p-6 text-sm font-bold resize-none h-40 outline-none focus:ring-4 focus:ring-brand-amber/20 border border-brand-black/5 mb-8 shadow-inner"
              autoFocus
            />
            <div className="flex gap-4">
              <button onClick={() => setItemToEdit(null)} className="flex-1 py-4 font-black text-brand-black/20 uppercase tracking-widest text-[10px] hover:text-brand-black transition-colors">Cancelar</button>
              <button 
                onClick={() => {
                  onUpdateComment(itemToEdit!.cartItemId, editCommentText);
                  setItemToEdit(null);
                }}
                className="flex-[2] py-4 bg-brand-black text-white font-black rounded-2xl uppercase tracking-[0.2em] text-[10px] shadow-xl"
              >
                Guardar Nota
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
