import React, { useState } from 'react';
import { 
  X, QrCode, Clock, Map, ShoppingCart, ConciergeBell, 
  Minus, Plus, Pencil, Trash2, AlertTriangle, User, 
  Share2, Banknote, CreditCard, Copy, Check, Utensils,
  Image as ImageIcon, Save
} from 'lucide-react';
import { CartItem, Category, MenuItem } from '../types';

export function QRModal({ onClose }: { onClose: () => void }) {
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://polleriabrunos.pe';
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(currentUrl)}&color=000000`;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col p-8 text-center"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-brand-black/50 hover:text-brand-black transition-colors z-10 bg-white/20 rounded-full">
          <X className="w-5 h-5"/>
        </button>

        <QrCode className="w-12 h-12 text-brand-black mx-auto mb-4" />
        <h3 className="text-2xl font-black text-brand-black mb-2 uppercase italic tracking-tighter">Escanea el QR</h3>
        <p className="text-sm text-brand-black/60 mb-8 font-medium leading-relaxed">
           ¡Lleva nuestra carta contigo! Con que escanees este código, podrás ver nuestro menú en tu celular.
        </p>

        <div className="bg-white/50 p-5 rounded-2xl mx-auto shadow-inner w-max border border-white/10">
           <img src={qrUrl} alt="QR Code" className="w-[200px] h-[200px] mix-blend-multiply" />
        </div>
      </div>
    </div>
  );
}

export function ScheduleModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
      >
         <div className="bg-brand-black p-6 flex items-center justify-between border-b border-white/5">
            <h3 className="text-xl font-black flex items-center gap-2 text-white uppercase tracking-tight italic">
               <Clock className="text-brand-amber" /> Horarios
            </h3>
            <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
               <X className="w-5 h-5"/>
            </button>
         </div>
         <div className="p-6">
            <ul className="space-y-4">
               <li className="flex justify-between items-center pb-4 border-b border-brand-black/10">
                  <span className="font-bold text-brand-black uppercase text-xs tracking-widest">Lunes - Domingo</span>
                  <span className="text-brand-black font-black text-sm">11:00 AM - 10:00 PM</span>
               </li>
               <li className="flex justify-between items-center">
                  <span className="font-bold text-brand-black uppercase text-xs tracking-widest">Ubicación</span>
                  <span className="text-brand-black/40 font-black text-sm uppercase">APROVISER PRIMERA ETAPA F-21</span>
               </li>
            </ul>
            <div className="mt-8 bg-white/50 p-5 rounded-2xl flex items-start gap-3 border border-white/20">
               <Map className="w-5 h-5 text-brand-black shrink-0 mt-0.5" />
               <p className="text-sm font-bold text-brand-black/60 leading-relaxed uppercase tracking-tight">
                 Aproviser Primera Etapa F-21 • Talara
               </p>
            </div>
         </div>
      </div>
    </div>
  )
}

export function PaymentQRModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText('936709235');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-[40px] p-10 shadow-2xl border border-white/20 text-center"
      >
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }} 
          className="absolute top-6 right-6 p-2 text-brand-black/30 hover:text-brand-black transition-all bg-white/20 rounded-full z-[310]"
        >
          <X className="w-5 h-5"/>
        </button>

        <QrCode className="w-12 h-12 text-brand-black mx-auto mb-4" />
        <h3 className="text-2xl font-black mb-8 text-brand-black uppercase tracking-tight italic">Pago Electrónico</h3>

        <div className="bg-white/50 p-4 rounded-2xl mb-8 border border-white/10 flex items-center justify-center gap-3">
            <div className="bg-[#742284] text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">Yape</div>
            <div className="bg-[#00D0B6] text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">Plin</div>
        </div>

        <div className="bg-white p-8 rounded-3xl mx-auto mb-8 relative border border-white/20 shadow-inner flex flex-col items-center justify-center">
            <span className="text-brand-black/40 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Pagar al número</span>
            <div className="flex items-center gap-4">
              <span className="text-3xl md:text-4xl font-black text-brand-black tracking-tighter">936709235</span>
              <button 
                onClick={copyToClipboard}
                className={`p-2 rounded-xl transition-all ${copied ? 'bg-green-500 text-white' : 'bg-brand-amber text-brand-black hover:bg-brand-black hover:text-white'}`}
                title="Copiar número"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            {copied && <span className="text-[9px] font-black text-green-600 uppercase mt-2 tracking-widest animate-bounce">Copiado con éxito</span>}
            <p className="mt-6 text-brand-black/40 text-[9px] font-black tracking-[0.3em] uppercase italic">El Point de Chachi</p>
        </div>

        <p className="text-sm text-brand-black/60 leading-relaxed font-medium italic">
          Realiza tu pago a este número y envíanos el comprobante por WhatsApp para confirmar tu pedido.
        </p>
      </div>
    </div>
  );
}

export function CashModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-[40px] p-10 shadow-2xl border border-white/20 text-center"
      >
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }} 
          className="absolute top-6 right-6 p-2 text-brand-black/30 hover:text-brand-black transition-all bg-white/20 rounded-full z-[310]"
        >
          <X className="w-5 h-5"/>
        </button>

        <Banknote className="w-12 h-12 text-brand-black mx-auto mb-4" />
        <h3 className="text-2xl font-black mb-6 text-brand-black uppercase tracking-tight italic">Efectivo</h3>
        
        <div className="bg-white/50 border border-white/20 p-8 rounded-3xl mb-8 shadow-inner">
          <p className="text-lg font-bold text-brand-black leading-tight uppercase tracking-widest">
            Aceptamos billetes de hasta <span className="text-3xl font-black block mt-2 text-brand-black">S/ 100.00</span>
          </p>
        </div>

        <p className="text-sm text-brand-black/50 leading-relaxed font-bold">
          Por favor, indícanos con cuánto pagarás para llevarte el vuelto exacto. ¡Gracias!
        </p>
      </div>
    </div>
  );
}

export function BankTransferModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const accounts = [
    { name: 'BCP', number: '123-4567890-1-23', type: 'Soles', titular: 'POLLERÍA BRUNO\'S' },
    { name: 'BBVA', number: '9876-5432-10-12345678', type: 'Soles', titular: 'POLLERÍA BRUNO\'S' }
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-[40px] p-10 shadow-2xl border border-white/20"
      >
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }} 
          className="absolute top-6 right-6 p-2 text-brand-black/30 hover:text-brand-black transition-all bg-white/20 rounded-full z-[310]"
        >
          <X className="w-5 h-5"/>
        </button>

        <CreditCard className="w-12 h-12 text-brand-black mx-auto mb-4" />
        <h3 className="text-2xl font-black text-center mb-8 text-brand-black uppercase tracking-tight italic">Transferencias</h3>

        <div className="space-y-5">
          {accounts.map((acc) => (
            <div key={acc.name} className="bg-white/50 p-5 rounded-2xl border border-white/20 shadow-sm group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-black text-brand-black tracking-wider">{acc.name}</h4>
                  <p className="text-[10px] text-brand-black/40 uppercase font-bold">{acc.type}</p>
                </div>
                <button 
                  onClick={() => copyToClipboard(acc.number, acc.name)}
                  className="p-2.5 bg-white rounded-xl shadow-sm border border-brand-black/5 hover:bg-brand-amber hover:text-brand-black transition-all text-brand-black/40"
                >
                  {copied === acc.name ? <Check className="w-4 h-4 text-brand-black"/> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-sm font-mono font-black tracking-widest mb-2 text-brand-black">{acc.number}</p>
              <p className="text-[10px] text-brand-black/40 font-bold uppercase tracking-widest">Titular: {acc.titular}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[11px] text-brand-black/40 text-center font-bold uppercase tracking-widest">
          Envíanos tu comprobante por WhatsApp.
        </p>
      </div>
    </div>
  );
}

export function AddDishModal({ onClose, onSave, categories }: { onClose: () => void, onSave: (dish: MenuItem) => void, categories: Category[] }) {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    categoryId: categories[0]?.id || '',
    tag: 'Nuevo',
    description: '',
    image: '',
    isTop: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.image) return;
    onSave({
      ...formData,
      id: Date.now()
    });
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/90 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-2xl bg-brand-amber rounded-[40px] shadow-2xl border border-white/20 overflow-hidden"
      >
        <div className="bg-brand-black p-8 flex items-center justify-between border-b border-white/5 relative overflow-hidden">
           <Utensils className="absolute -right-4 -bottom-4 w-32 h-32 text-brand-amber/5 rotate-12" />
           
           <div className="relative z-10">
              <h3 className="text-3xl font-black text-white uppercase italic tracking-tight flex items-center gap-4">
                 <Plus className="text-brand-amber w-8 h-8" /> Registrar Plato
              </h3>
              <p className="text-brand-amber/60 text-[10px] font-black tracking-[0.3em] uppercase mt-1">Nuevo Potaje en Bitácora</p>
           </div>
           <button onClick={onClose} className="relative z-10 p-3 bg-white/10 text-white hover:bg-white/20 rounded-2xl transition-all">
              <X className="w-6 h-6"/>
           </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Imagen del Plato (URL)</label>
                    <div className="flex gap-2">
                       <input 
                          type="text"
                          value={formData.image}
                          onChange={(e) => setFormData({...formData, image: e.target.value})}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-bold text-brand-black focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all shadow-inner"
                       />
                    </div>
                 </div>

                 <div className="aspect-square bg-white rounded-[32px] overflow-hidden border border-white/20 flex items-center justify-center relative group shadow-xl">
                    {formData.image ? (
                       <>
                          <img src={formData.image} alt="Preview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                       </>
                    ) : (
                       <div className="flex flex-col items-center gap-4 text-brand-black/10">
                          <ImageIcon className="w-16 h-16" />
                          <p className="text-[10px] font-black uppercase tracking-widest text-brand-black/20">Vista Previa</p>
                       </div>
                    )}
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Nombre del Plato</label>
                    <input 
                       type="text"
                       required
                       value={formData.title}
                       onChange={(e) => setFormData({...formData, title: e.target.value})}
                       placeholder="Ej: Lomo Saltado al Wok"
                        className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-bold text-brand-black focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all shadow-inner"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Precio (S/)</label>
                       <input 
                          type="text"
                          required
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          placeholder="45.00"
                           className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-black text-brand-black focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all shadow-inner"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Tag / Etiqueta</label>
                       <input 
                          type="text"
                          value={formData.tag}
                          onChange={(e) => setFormData({...formData, tag: e.target.value})}
                          placeholder="Nuevo, Clásico..."
                          className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-bold text-brand-black focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all shadow-inner"
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Categoría</label>
                    <select 
                       value={formData.categoryId}
                       onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                        className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-bold text-brand-black focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all appearance-none cursor-pointer shadow-inner"
                    >
                       {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.label}</option>
                       ))}
                    </select>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[11px] font-black text-brand-black/30 tracking-widest uppercase">Descripción</label>
                    <textarea 
                       value={formData.description}
                       onChange={(e) => setFormData({...formData, description: e.target.value})}
                       placeholder="Detalles sobre este exquisito plato..."
                        className="w-full bg-white border border-brand-black/5 rounded-2xl px-6 py-4 text-sm font-medium text-brand-black/70 focus:ring-4 focus:ring-brand-amber/10 focus:outline-none transition-all h-32 resize-none shadow-inner"
                    />
                 </div>

                 <div className="flex items-center gap-3 bg-white/20 p-4 rounded-2xl border border-white/20 shadow-sm">
                    <input 
                       type="checkbox"
                       id="isTop"
                       checked={formData.isTop}
                       onChange={(e) => setFormData({...formData, isTop: e.target.checked})}
                        className="w-5 h-5 rounded-lg border-brand-black/10 text-brand-black focus:ring-brand-amber/20 cursor-pointer"
                    />
                    <label htmlFor="isTop" className="text-xs font-black text-brand-black/60 uppercase tracking-widest cursor-pointer">Destacar en Portada (Top 3)</label>
                 </div>
              </div>
           </div>

           <div className="mt-12 flex gap-4">
              <button 
                 type="button"
                 onClick={onClose}
                 className="flex-1 px-8 py-5 rounded-[24px] border border-brand-black/10 text-brand-black/40 font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-black/5 transition-all"
              >
                 Cancelar
              </button>
              <button 
                 type="submit"
                 className="flex-[2] px-8 py-5 rounded-[24px] bg-brand-black hover:bg-brand-black/90 text-white font-black text-xs uppercase tracking-[0.3em] shadow-xl shadow-brand-black/20 transition-all flex items-center justify-center gap-3"
              >
                 <Save className="w-5 h-5" /> Lanzar al Menú
              </button>
           </div>
        </form>
      </div>
    </div>
  );
}

export function LoginModal({ onClose, onLogin }: { onClose: () => void, onLogin: (role: 'cliente' | 'admin') => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((username === 'admin' || username === 'cliente') && password === '123456') {
      onLogin(username as 'admin' | 'cliente');
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-brand-amber rounded-[40px] p-10 shadow-2xl border border-white/20"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-brand-black/30 hover:text-brand-black transition-colors bg-white/20 rounded-full">
          <X className="w-5 h-5"/>
        </button>

        <User className="w-12 h-12 text-brand-black mx-auto mb-4" />
        <h3 className="text-2xl font-black text-center mb-8 text-brand-black uppercase tracking-tight italic">Acceso</h3>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black text-brand-black/40 mb-2 uppercase tracking-[0.2em]">Usuario</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase())}
              className="w-full bg-white border border-brand-black/5 rounded-2xl px-5 py-4 text-brand-black outline-none focus:ring-4 focus:ring-brand-amber/10 transition-all font-bold placeholder:text-brand-black/20"
              placeholder="admin o cliente"
              required
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-brand-black/40 mb-2 uppercase tracking-[0.2em]">Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-brand-black/5 rounded-2xl px-5 py-4 text-brand-black outline-none focus:ring-4 focus:ring-brand-amber/10 transition-all font-bold placeholder:text-brand-black/20"
              placeholder="••••••"
              required
            />
          </div>

          {error && <p className="text-red-500 text-xs font-black text-center mt-2 uppercase tracking-widest">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-brand-black text-white font-black py-5 rounded-2xl mt-4 hover:bg-brand-black/90 transition-all uppercase tracking-[0.2em] shadow-lg"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  )
}

export function DeveloperModal({ onClose }: { onClose: () => void }) {
  const whatsappNumber = '930288404';
  const whatsappUrl = `https://wa.me/51${whatsappNumber}?text=${encodeURIComponent('Hola Manguito Labs, vi su trabajo en El Point de Chachi y me interesa una carta digital para mi negocio.')}`;

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/95 backdrop-blur-md"
      />
      <div 
        className="relative w-full max-w-sm bg-white rounded-[48px] p-10 border border-brand-red/10 text-center shadow-2xl overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-brand-amber/20 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-brand-red/20 rounded-full blur-3xl opacity-50" />

        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-brand-black/20 hover:text-brand-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10 mb-8 mt-4">
          <div className="w-20 h-20 bg-brand-black rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-white/10 group overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-red to-brand-amber opacity-0 group-hover:opacity-20 transition-opacity" />
             <Utensils className="w-10 h-10 text-brand-amber" />
          </div>
          <h3 className="text-3xl font-black mb-3 text-brand-black uppercase italic tracking-tighter">¿Deseas una carta así?</h3>
          <p className="text-sm text-brand-black/50 font-bold uppercase tracking-tight px-4 leading-relaxed">
            Si tienes un negocio y deseas digitalizar tu experiencia como lo hizo <span className="text-brand-red">El Point de Chachi</span>, contáctanos hoy.
          </p>
        </div>

        <div className="relative z-10">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-brand-black text-white hover:bg-brand-red font-black py-6 rounded-[24px] shadow-2xl transition-all active:scale-95 uppercase text-xs tracking-[0.3em] italic"
          >
            HABLAR POR WHATSAPP
          </a>
        </div>

        <p className="relative z-10 mt-8 text-[9px] font-black text-brand-black/20 uppercase tracking-[0.6em] italic">
          MANGUITO LABS © 2026
        </p>
      </div>
    </div>
  );
}
