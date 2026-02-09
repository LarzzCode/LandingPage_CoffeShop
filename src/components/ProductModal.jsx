import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Plus, Coffee, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

export default function ProductModal() {
  const { selectedProduct, closeModal, addToCart, triggerAnimation } = useCartStore();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerAnimation(selectedProduct.image, { x: rect.left, y: rect.top });
    addToCart(selectedProduct);
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 w-full max-w-4xl rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl flex flex-col md:flex-row relative max-h-[90vh] md:max-h-auto"
            >
              
              <button onClick={closeModal} className="absolute top-4 right-4 z-20 p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-orange-600 transition">
                <X className="w-5 h-5" />
              </button>

              {/* Kiri: Gambar */}
              <div className="md:w-1/2 h-64 md:h-auto relative bg-zinc-800">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover opacity-90" />
              </div>

              {/* Kanan: Detail */}
              <div className="md:w-1/2 p-8 flex flex-col bg-zinc-900">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-zinc-800 text-orange-500 border border-zinc-700 rounded-lg text-xs font-bold mb-4 uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                  
                  <h2 className="text-3xl font-bold text-white mb-2">{selectedProduct.name}</h2>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-zinc-300 font-bold">{selectedProduct.rating}</span>
                    <span className="text-zinc-600">|</span>
                    <span className="text-zinc-400 text-sm">Best Seller</span>
                  </div>
                  
                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {selectedProduct.description} Rasakan keseimbangan rasa yang sempurna untuk menemani setiap baris kodemu.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl border border-zinc-700">
                      <Coffee className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Roast</p>
                        <p className="text-sm font-semibold text-zinc-200">Medium Dark</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl border border-zinc-700">
                      <ShieldCheck className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Quality</p>
                        <p className="text-sm font-semibold text-zinc-200">100% Arabica</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-zinc-800 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-zinc-500 uppercase font-bold">Total Price</p>
                    <p className="text-3xl font-black text-white">
                      {selectedProduct.price / 1000}K
                    </p>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    className="flex-1 py-4 px-6 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-900/40 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" /> Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}