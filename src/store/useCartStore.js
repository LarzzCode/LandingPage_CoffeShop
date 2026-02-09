import { create } from 'zustand';

export const useCartStore = create((set) => ({
  // --- STATE DATA ---
  cart: [],
  isCartOpen: false,
  animations: [], 
  selectedProduct: null, // State untuk Modal Detail

  // --- ACTIONS LOGIC ---

  // 1. Trigger Animasi Terbang
  triggerAnimation: (image, startPos) => {
    const id = Date.now();
    set((state) => ({
      animations: [...state.animations, { id, image, startPos }]
    }));

    setTimeout(() => {
      set((state) => ({
        animations: state.animations.filter((anim) => anim.id !== id)
      }));
    }, 800);
  },

  // 2. Buka/Tutup Modal Detail
  openModal: (product) => set({ selectedProduct: product }),
  closeModal: () => set({ selectedProduct: null }),

  // 3. Logic Cart (Tambah, Kurang, Hapus)
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find((item) => item.id === product.id);

    if (existingItem) {
      return {
        cart: state.cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
    }
    return { 
      cart: [...state.cart, { ...product, quantity: 1 }],
    };
  }),

  decreaseQuantity: (productId) => set((state) => {
    const existingItem = state.cart.find((item) => item.id === productId);
    
    if (existingItem?.quantity === 1) {
      return { cart: state.cart.filter((item) => item.id !== productId) };
    }
    
    return {
      cart: state.cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ),
    };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((item) => item.id !== productId),
  })),

  // 4. UI Controls
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeCart: () => set({ isCartOpen: false }),
  clearCart: () => set({ cart: [] }),
}));