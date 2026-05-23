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
      // Monday to Sunday: 11:00 AM (11) to 10:00 PM (22)
      if (h >= 11 && h < 22) open = true;
      
      setIsOpen(open);
    };
    
    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, []);

  return isOpen;
}
