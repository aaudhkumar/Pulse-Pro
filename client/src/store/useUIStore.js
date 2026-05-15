import { create } from 'zustand';

export const useUIStore = create((set) => ({
  
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  
  activeModal: null, 
  setActiveModal: (modalId) => set({ activeModal: modalId }),
  closeModal: () => set({ activeModal: null }),

  
  isHighContrast: false,
  setHighContrast: (val) => set({ isHighContrast: val }),
}));