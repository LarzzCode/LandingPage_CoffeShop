/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#FDF8F6',  // Background halaman (seperti foam susu)
          100: '#F2E8E5', // Background elemen sekunder
          200: '#EADDD7', // Border halus
          600: '#8C6B5D', // Warna aksen/tombol (Cinnamon)
          800: '#4A3B32', // Teks utama (Espresso roast)
          900: '#2B211E', // Teks heading (Dark roast)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Pastikan font modern
      }
    },
  },
  plugins: [],
}