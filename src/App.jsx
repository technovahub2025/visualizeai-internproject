import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import MainLayout from "./layout/MainLayout";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-100 transition-all duration-700">

        {/* Floating Ambient Blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-purple-300/20 blur-3xl rounded-full"
          />

          <motion.div
            animate={{ y: [0, 60, 0] }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute top-1/2 -right-32 w-[400px] h-[400px] bg-indigo-300/20 blur-3xl rounded-full"
          />
        </div>

        {/* Header */}
        <header className="relative z-10 pt-8 pb-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-xl px-8 py-3 rounded-full border border-white/40 shadow-xl"
          >
            <Sparkles className="text-indigo-600 animate-pulse" size={20} />
            <h1 className="text-3xl md:text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              VOGUE.AI
            </h1>
          </motion.div>

          <p className="text-gray-600 mt-3 font-medium">
            AI-Powered Virtual Fitting Studio
          </p>
        </header>

        {/* Main Application Layout */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <MainLayout />
        </main>

      </div>
    </AppProvider>
  );
}

export default App;