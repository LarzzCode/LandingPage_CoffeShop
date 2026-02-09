import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Fullstack Dev",
      text: "Tempat terbaik buat coding. Wifi kencang, kopinya nendang, playlist-nya pas banget buat fokus.",
      rating: 5
    },
    {
      id: 2,
      name: "Siska Kohl",
      role: "Content Creator",
      text: "Aestetik parah! Setiap sudut bisa jadi spot foto. Pastry-nya juga enak banget, garing di luar lembut di dalam.",
      rating: 5
    },
    {
      id: 3,
      name: "Dedi Corbuzier",
      role: "Podcaster",
      text: "Kopi hitamnya jujur. Gak pake gula udah manis natural dari bijinya. Recommended buat yang paham kopi.",
      rating: 4
    }
  ];

  return (
    <section className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-white mb-4">WHAT THEY SAY</h2>
          <p className="text-zinc-500">Jujur dari mereka yang sudah mencicipi.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 relative hover:-translate-y-2 transition-transform duration-300">
              <Quote className="absolute top-8 right-8 text-zinc-800 w-12 h-12 rotate-180" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>

              <p className="text-zinc-300 mb-6 leading-relaxed relative z-10">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-amber-600 flex items-center justify-center font-bold text-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{review.name}</h4>
                  <p className="text-zinc-500 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}