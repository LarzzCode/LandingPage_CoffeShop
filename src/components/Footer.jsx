import { Coffee, Instagram, Twitter, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="h-6 w-6 text-orange-500" />
              <span className="font-black text-xl text-white tracking-tighter">
                KOPI<span className="text-orange-500">.LOGIKA</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Menyeduh imajinasi dan logika dalam satu cangkir. Teman terbaik para pemikir dan pekerja kreatif.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-orange-600 transition"><Instagram size={18}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-orange-600 transition"><Twitter size={18}/></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#home" className="hover:text-orange-500 transition">Home</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition">Our Menu</a></li>
              <li><a href="#story" className="hover:text-orange-500 transition">Story</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Visit Us</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                <span>Jl. Senja Utama No. 42,<br/>Jakarta Selatan, 12345</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <span>+62 851-7438-8765</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Simple) */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-zinc-400 text-sm mb-4">Dapat promo kopi gratis setiap bulan.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg w-full focus:outline-none focus:border-orange-500 text-sm"
              />
              <button className="bg-orange-600 px-4 py-2 rounded-lg text-white font-bold hover:bg-orange-700 transition">
                OK
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-zinc-800 pt-8 text-center">
          <p className="text-zinc-600 text-xs">
            © 2026 Kopi Logika. All rights reserved. Designed with caffeine.
          </p>
        </div>

      </div>
    </footer>
  );
}