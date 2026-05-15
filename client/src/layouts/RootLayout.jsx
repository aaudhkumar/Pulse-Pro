import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast"; 
import { motion, AnimatePresence } from "framer-motion";
import { ScrollToTop } from "../components/shared/ScrollToTop";

export const RootLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-white selection:text-black antialiased">
      
      <ScrollToTop />

      
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(9, 9, 11, 0.92)",
            color: "#fafafa",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontWeight: "600",
            padding: "14px 18px",
            backdropFilter: "blur(12px)",
            boxShadow: "0 24px 60px -24px rgba(0,0,0,0.9)",
          },
          
          success: {
            icon: (
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            ),
          },
          error: { icon: <div className="w-2 h-2 rounded-full bg-white/20" /> },
        }}
      />

      
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative min-h-screen"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>

      
      
    </div>
  );
};
