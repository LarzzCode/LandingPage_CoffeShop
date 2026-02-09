import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { Star, Plus, Info } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { addToCart, triggerAnimation, openModal } = useCartStore();

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const categories = ['all', 'hot', 'cold', 'pastry'];

  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerAnimation(item.image, { x: rect.left, y: rect.top });
    addToCart(item);
  };

  return (
    <section id="menu" className="py-24 bg-zinc-950 relative overflow-hidden">
      
      {/* Decorative Blur */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl font-black text-white tracking-tight mb-2">
              OUR <span className="text-orange-500">LINEUP</span>.
            </h2>
            <p className="text-zinc-500">Dikurasi khusus untuk menemani produktivitas.</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 p-1 bg-zinc-900 rounded-full border border-zinc-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-orange-600 text-white shadow-lg' 
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={item.id}
                className="group relative bg-zinc-900 rounded-3xl border border-zinc-800 hover:border-orange-500/50 hover:bg-zinc-800/80 transition-all duration-300 flex flex-col overflow-hidden"
              >
                
                {/* Image Area */}
                <div 
                  onClick={() => openModal(item)}
                  className="h-64 overflow-hidden relative cursor-pointer"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
                    <span className="text-xs font-bold text-white">{item.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 onClick={() => openModal(item)} className="text-xl font-bold text-white cursor-pointer hover:text-orange-500 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-lg font-black text-orange-500">
                      {item.price / 1000}K
                    </span>
                  </div>
                  
                  <p className="text-zinc-500 text-sm mb-6 line-clamp-2 flex-grow">
                    {item.description}
                  </p>
                  
                  <div className="flex gap-3 mt-auto">
                    <button 
                      onClick={() => openModal(item)}
                      className="flex-1 py-3 rounded-xl border border-zinc-700 text-zinc-300 font-bold text-sm hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                    >
                       <Info size={16}/> Detail
                    </button>
                    <button 
                      onClick={(e) => handleAddToCart(e, item)}
                      className="flex-1 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-orange-500 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Plus size={16} /> Add
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}