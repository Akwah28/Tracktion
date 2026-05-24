import { motion } from "motion/react";
import { ArrowRight, Target } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Landing() {
  const { signIn } = useAuth();

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background flair */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full relative z-10 flex flex-col items-center text-center space-y-8"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
          className="w-20 h-20 bg-indigo-600 flex items-center justify-center rounded-2xl rotate-3 shadow-xl shadow-indigo-200"
        >
          <Target className="w-10 h-10 text-white -rotate-3" />
        </motion.div>
        
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-indigo-900 italic">
            TRACKTION
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed max-w-sm mx-auto">
            A minimalist tracker for building momentum and crushing your daily goals.
          </p>
        </div>

        <motion.button
          onClick={signIn}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-colors mt-8"
        >
          Continue with Google
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
