import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Send, CheckCircle } from 'lucide-react';

export default function Reservation() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    pax: '2',
    notes: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format Pesan WhatsApp
    const phoneNumber = "6285174388765"; // Ganti Nomor WA Admin
    const message = `Halo Kopi Logika, saya ingin reservasi meja:%0A%0A` +
      `👤 Nama: ${form.name}%0A` +
      `📞 No. HP: ${form.phone}%0A` +
      `📅 Tanggal: ${form.date}%0A` +
      `⏰ Jam: ${form.time}%0A` +
      `👥 Jumlah Orang: ${form.pax}%0A` +
      `📝 Catatan: ${form.notes || '-'}`;

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="reservation" className="py-24 bg-zinc-950 relative overflow-hidden">
      
      {/* Background Gradient Accent */}
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-orange-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Kolom Kiri: Teks & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2 block">
              Book A Table
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              AMANKAN <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                KURSI KODINGMU.
              </span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Jangan sampai kehabisan spot favorit. Reservasi sekarang untuk meeting, coding marathon, atau sekadar bengong estetik.
            </p>

            {/* Info Box */}
            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
              <h4 className="text-white font-bold flex items-center gap-2 mb-4">
                <Clock className="text-orange-500" size={20} /> Jam Operasional
              </h4>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="flex justify-between border-b border-zinc-800 pb-2">
                  <span>Senin - Jumat</span>
                  <span className="text-white font-mono">08:00 - 22:00</span>
                </li>
                <li className="flex justify-between pt-2">
                  <span>Sabtu - Minggu</span>
                  <span className="text-white font-mono">09:00 - 23:00</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Kolom Kanan: Form Modern */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative group"
          >
            {/* Hiasan Border Glow saat Hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-500 blur-lg"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Input Nama */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Nama Lengkap</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="John Doe"
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-zinc-700"
                  />
                </div>
                 {/* Input No HP */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">WhatsApp</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="0812..."
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all placeholder:text-zinc-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 {/* Input Tanggal */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2">
                    <Calendar size={12}/> Tanggal
                  </label>
                  <input 
                    type="date" 
                    name="date"
                    required
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all [color-scheme:dark]"
                  />
                </div>
                 {/* Input Jam */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2">
                    <Clock size={12}/> Jam
                  </label>
                  <input 
                    type="time" 
                    name="time"
                    required
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Input Jumlah Orang (Select) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2">
                  <Users size={12}/> Jumlah Orang
                </label>
                <select 
                    name="pax"
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                >
                    <option value="1">1 Orang (Me Time)</option>
                    <option value="2">2 Orang (Date/Meeting)</option>
                    <option value="4">3-4 Orang (Squad)</option>
                    <option value="6+">Lebih dari 5 (Rame-rame)</option>
                </select>
              </div>

              {/* Tombol Submit */}
              <button 
                type="submit"
                className="w-full py-4 bg-white text-zinc-950 font-black text-lg rounded-xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-white/5"
              >
                <Send size={20} className="rotate-45 mb-1" /> Reservasi via WA
              </button>
              
              <p className="text-center text-zinc-600 text-xs">
                *Data akan dikirim langsung ke WhatsApp Admin
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}