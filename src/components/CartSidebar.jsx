import { X, Trash2, Plus, Minus, ShoppingBag, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';

export default function CartSidebar() {
  const { cart, isCartOpen, closeCart, decreaseQuantity, addToCart, removeFromCart } = useCartStore();
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    const phoneNumber = "6285174388765"; 
    let message = `Halo Admin Kopi Logika, saya ingin memesan:%0A%0A`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}%0A`;
    });
    message += `%0A*Total: Rp ${totalPrice.toLocaleString('id-ID')}*`;
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-zinc-900 border-l border-zinc-800 z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-500" /> Your Cart
              </h2>
              <button onClick={closeCart} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400"><X className="w-6 h-6" /></button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-zinc-600">
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div layout key={item.id} className="flex gap-4 bg-zinc-800/50 p-3 rounded-2xl border border-zinc-700/50">
                    <img src={item.image} className="h-20 w-20 rounded-xl object-cover bg-zinc-800"/>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between">
                        <h3 className="font-bold text-zinc-100 line-clamp-1">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-400"><Trash2 className="w-4 h-4"/></button>
                      </div>
                      <div className="flex justify-between items-end">
                        <p className="font-bold text-orange-500">{item.price / 1000}K</p>
                        <div className="flex items-center gap-3 bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                          <button onClick={() => decreaseQuantity(item.id)} className="w-6 h-6 bg-zinc-800 text-white rounded flex items-center justify-center hover:bg-zinc-700"><Minus className="w-3 h-3"/></button>
                          <span className="text-sm font-bold w-4 text-center text-white">{item.quantity}</span>
                          <button onClick={() => addToCart(item)} className="w-6 h-6 bg-zinc-800 text-white rounded flex items-center justify-center hover:bg-zinc-700"><Plus className="w-3 h-3"/></button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-800 bg-zinc-900">
                <div className="flex justify-between mb-4 text-lg font-bold text-white">
                  <span>Total</span><span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-500 transition flex justify-center items-center gap-2 shadow-lg shadow-green-900/20"
                >
                  <Send className="w-5 h-5" /> Checkout WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}