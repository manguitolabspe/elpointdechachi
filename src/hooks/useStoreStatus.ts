import { useState, useEffect } from 'react';

export function useStoreStatus() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      const p = new Date();
      const n = p.toLocaleTimeString('en-US', { timeZone: 'America/Lima', hour12: false });
      const [h, m] = n.split(':').map(Number);
      const d = p.getDay();
      
      let open = false;
      if (d >= 1 && d <= 6) { // Lunes a Sábado: 11:00 a 22:00
        if (h >= 11 && h < 22) open = true;
      } else if (d === 0) { // Domingo: 11:00 a 19:00
        if (h >= 11 && h < 19) open = true;
      }
      setIsOpen(open);
    };
    
    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, []);

  return isOpen;
}
