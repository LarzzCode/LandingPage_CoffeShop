import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StorySection from './components/StorySection';
import Reservation from './components/Reservation'; // <--- Import Ini
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import FlyingCartAnimation from './components/FlyingCartAnimation';
import ProductModal from './components/ProductModal';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative selection:bg-orange-500 selection:text-white">
      
      {/* --- GLOBAL OVERLAYS --- */}
      <FlyingCartAnimation />
      <ProductModal /> 
      <CartSidebar />
      
      {/* --- UI UTAMA --- */}
      <Navbar />
      
      <main>
        <Hero />
        <MenuSection />
        <StorySection />
        <Reservation />   {/* <--- Masukkan Di Sini */}
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;