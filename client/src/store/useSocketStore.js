import { create } from 'zustand';

export const useSocketStore = create((set) => ({
  
  isConnected: false,
  latency: 0,
  lastError: null,
  transport: 'offline', 

  
  setConnected: (status, transport = 'websocket') => set({ 
    isConnected: status, 
    transport, 
    lastError: null 
  }),

  setDisconnected: () => set({ 
    isConnected: false, 
    transport: 'offline' 
  }),

  setLatency: (ms) => set({ latency: ms }),

  setError: (error) => set({ 
    lastError: error, 
    isConnected: false 
  }),

  
  getQuality: () => {
    const { latency, isConnected } = useSocketStore.getState();
    if (!isConnected) return 'DISCONNECTED';
    if (latency < 100) return 'OPTIMAL';
    if (latency < 300) return 'DEGRADED';
    return 'CRITICAL';
  }
}));