import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-zinc-950">
      
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1470&auto=format&fit=crop" 
          alt="Coffee Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              <Sparkles size={14} /> Premium Coding Fuel
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
              CODE.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-700">
                BREW.
              </span><br/>
              REPEAT.
            </h1>
            
            <p className="text-xl text-zinc-400 mb-10 max-w-lg leading-relaxed border-l-2 border-zinc-800 pl-6">
              Bukan sekadar kopi. Ini adalah bahan bakar untuk setiap baris kode dan ide liarmu. Disajikan dengan presisi algoritma.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#menu" className="px-8 py-4 bg-orange-600 text-white rounded-full font-bold hover:bg-orange-700 transition-all hover:scale-105 flex items-center gap-3 shadow-lg shadow-orange-900/50">
                Pesan Sekarang <ArrowRight className="h-5 w-5" />
              </a>
              <button className="px-8 py-4 border border-zinc-700 text-zinc-300 rounded-full font-bold hover:bg-zinc-900 hover:text-white transition-all">
                Lihat Story
              </button>
            </div>
          </div>

          {/* Right: Visual Accent (Optional) */}
          <div className="hidden lg:block relative">
            {/* Bisa dikosongkan agar teks lebih dominan, atau diisi ilustrasi abstrak */}
          </div>

        </div>
      </div>
    </section>
  );
}