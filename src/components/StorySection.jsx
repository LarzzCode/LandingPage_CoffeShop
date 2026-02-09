import { ArrowUpRight, Coffee, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section id="story" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Responsive Text */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-4">
              NOT JUST <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                A CUP OF COFFEE.
              </span>
            </h2>
          </div>
          <div className="md:mb-2 pl-4 border-l-2 border-orange-500">
            <p className="text-zinc-400 text-sm md:text-base max-w-xs">
              Sebuah dedikasi pada rasa, estetika, dan momen yang terhenti di setiap tegukan.
            </p>
          </div>
        </div>

        {/* BENTO GRID LAYOUT - Responsive Magic Here */}
        {/* Mobile: 1 Kolom | Tablet/Desktop: 4 Kolom & Tinggi Tetap */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          
          {/* 1. Main Visual (Gede) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-zinc-900 min-h-[300px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" 
              alt="Roasting" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-1">The Roastery</h3>
                <p className="text-xs text-zinc-300">Mesin Giesen W6A, profil roasting presisi untuk rasa maksimal.</p>
              </div>
            </div>
          </motion.div>

          {/* 2. Philosophy (Teks) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col justify-between border border-zinc-800 hover:border-orange-500/30 transition-colors group"
          >
            <Coffee className="w-10 h-10 text-orange-500 mb-4" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">Slow Bar Philosophy.</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Kami percaya kopi tidak boleh diburu-buru. Setiap gram ditimbang, setiap detik ekstraksi dihitung. 
                Menunggu pesanan adalah bagian dari terapi.
              </p>
            </div>
            <button className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-orange-500 hover:text-orange-400">
              Read Journey <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </motion.div>

          {/* 3. Stats (Kotak Kecil 1) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-orange-600 rounded-3xl p-6 flex flex-col justify-center items-center text-center text-white min-h-[150px]"
          >
            <Award className="w-8 h-8 mb-2 text-white/80" />
            <span className="text-4xl font-black">4.9</span>
            <span className="text-xs font-bold uppercase tracking-wide opacity-80">Avg Rating</span>
          </motion.div>

          {/* 4. Open Hours (Kotak Kecil 2) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-zinc-800 rounded-3xl p-6 flex flex-col justify-center border border-zinc-700 min-h-[150px]"
          >
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-6 h-6 text-orange-500" />
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <h4 className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Open Daily</h4>
            <p className="text-xl font-bold text-white">08:00 - 22:00</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}