import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { useEffect, useState } from 'react';

export default function FlyingCartAnimation() {
  const animations = useCartStore((state) => state.animations);
  const [targetPos, setTargetPos] = useState({ x: window.innerWidth - 50, y: 30 });

  // Fungsi untuk melacak posisi tombol cart secara real-time
  // Karena navbar bisa pindah saat scroll, kita perlu update targetnya
  useEffect(() => {
    const updateTarget = () => {
      const cartBtn = document.getElementById('cart-btn');
      if (cartBtn) {
        const rect = cartBtn.getBoundingClientRect();
        setTargetPos({
          // Targetkan ke tengah tombol
          x: rect.left + (rect.width / 2) - 16, // -16 untuk kompensasi setengah lebar gambar animasi
          y: rect.top + (rect.height / 2) - 16  // -16 untuk kompensasi setengah tinggi gambar animasi
        });
      }
    };

    // Update saat mount dan saat scroll/resize
    updateTarget();
    window.addEventListener('resize', updateTarget);
    window.addEventListener('scroll', updateTarget);

    return () => {
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('scroll', updateTarget);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {animations.map((anim) => (
          <motion.img
            key={anim.id}
            src={anim.image}
            initial={{ 
              opacity: 1, 
              scale: 1,
              x: anim.startPos.x, 
              y: anim.startPos.y,
              borderRadius: "20%", // Awal kotak rounded
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              position: "absolute" 
            }}
            animate={{ 
              opacity: 0.5, // Sedikit transparan saat mendekat
              scale: 0.1,   // Mengecil sampai hilang
              x: targetPos.x, 
              y: targetPos.y,
              rotate: 360,  // Efek putar biar dinamis
              borderRadius: "50%"
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.16, 1, 0.3, 1] // Bezier curve untuk efek "lempar" yang natural
            }}
            className="w-16 h-16 object-cover border-2 border-orange-500 z-[9999]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}