import { Coffee, ShoppingBag, Menu, X, Home, BookOpen, Star, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // State untuk animasi "Blub" (Bumping)
  const [isBumping, setIsBumping] = useState(false);
  
  const { cart, toggleCart } = useCartStore();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // 1. Efek Scroll Glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Efek "Blub" saat jumlah item berubah
  useEffect(() => {
    if (totalItems === 0) return;

    setIsBumping(true);
    
    // Matikan animasi setelah 300ms (durasi pantulan)
    const timer = setTimeout(() => {
      setIsBumping(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [totalItems]);

  const navLinks = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Menu', href: '#menu', icon: BookOpen },
    { name: 'Story', href: '#story', icon: Star },
    { name: 'Contact', href: '#footer', icon: Phone },
  ];

  return (
    <>
      {/* Container Utama: Fixed, Centered, Floating */}
      <nav 
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out flex items-center justify-between px-2
          ${isScrolled 
            ? 'top-6 w-[90%] md:w-fit bg-zinc-900/60 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 py-2 pl-4 pr-2 rounded-full' 
            : 'top-8 w-[95%] md:w-fit bg-transparent border border-transparent py-3 pl-4 pr-2 rounded-full'
          }
        `}
      >
        
        {/* LOGO */}
        <div className="flex items-center gap-2 md:mr-8">
          <div className={`p-1.5 rounded-full transition-colors ${isScrolled ? 'bg-orange-600' : 'bg-white/10 backdrop-blur-md'}`}>
            <Coffee className={`w-4 h-4 ${isScrolled ? 'text-white' : 'text-orange-500'}`} />
          </div>
          <span className={`font-black tracking-tight text-lg transition-colors ${isScrolled ? 'text-white' : 'text-white'}`}>
            KOPI<span className="text-orange-500">LOGIKA</span>
          </span>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5 backdrop-blur-sm mx-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative px-5 py-2 rounded-full text-sm font-bold text-zinc-400 hover:text-white transition-all hover:bg-white/10 flex items-center gap-2 group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity absolute left-3"></span>
              {link.name}
            </a>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">
          
          {/* --- TOMBOL CART DENGAN ANIMASI BLUB --- */}
          <button 
            id="cart-btn"
            onClick={toggleCart}
            className={`relative p-3 rounded-full transition-all duration-300 group ${
              isScrolled 
                ? 'hover:bg-zinc-800 text-zinc-300 hover:text-white' 
                : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md'
            } ${
              // Logika class animasi di sini:
              isBumping ? 'scale-125 bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.6)]' : 'scale-100'
            }`}
          >
            <ShoppingBag className={`w-5 h-5 transition-transform ${isBumping ? 'rotate-12' : 'group-hover:scale-110'}`} />
            
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-orange-600 text-[10px] font-bold text-white flex items-center justify-center rounded-full border border-zinc-900 shadow-sm">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </nav>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] z-40 md:hidden"
          >
            <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 text-zinc-300 hover:text-white transition-all font-bold"
                >
                  <div className="p-2 bg-zinc-800 rounded-xl text-orange-500">
                    <link.icon size={20} />
                  </div>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}