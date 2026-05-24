import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGoals } from "../hooks/useGoals";
import { cn } from "../lib/utils";
import * as Icons from "lucide-react";

const ICONS = ["Dumbbell", "BookOpen", "Droplets", "Moon", "Sun", "Coffee", "Briefcase", "PenTool", "Music", "Heart"];
const COLORS = ["#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444", "#14b8a6"];

export default function CreateGoal() {
  const navigate = useNavigate();
  const { addGoal } = useGoals();
  
  const [title, setTitle] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsSubmitting(true);
    try {
      await addGoal(title, selectedIcon, selectedColor);
      navigate("/dashboard");
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <header className="px-6 py-6 flex items-center gap-4 sticky top-0 bg-[#F1F5F9]/80 backdrop-blur-xl z-20">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">New Goal</h1>
      </header>

      <main className="px-6 max-w-md mx-auto pt-4 pb-24">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block mb-2">What do you want to track?</label>
            <input
              type="text"
              placeholder="e.g. Read 20 pages"
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoFocus
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 transition-all font-medium"
            />
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block mb-2">Choose an icon</label>
            <div className="grid grid-cols-5 gap-3">
              {ICONS.map(iconName => {
                const IconComp = (Icons as any)[iconName] || Icons.Circle;
                const isSelected = selectedIcon === iconName;
                return (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setSelectedIcon(iconName)}
                    className={cn(
                      "aspect-square rounded-xl flex items-center justify-center transition-all",
                      isSelected 
                        ? "bg-indigo-50 border-2 border-indigo-500 text-indigo-600 shadow-sm" 
                        : "bg-slate-50 border-2 border-transparent text-slate-500 hover:bg-slate-100"
                    )}
                  >
                    <IconComp className="w-6 h-6" />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block mb-2">Pick a color</label>
            <div className="flex flex-wrap gap-3">
              {COLORS.map(color => {
                const isSelected = selectedColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-transform",
                      isSelected ? "scale-110 ring-2 ring-offset-2 ring-offset-slate-50 shadow-md" : "hover:scale-110"
                    )}
                    style={{ backgroundColor: color, ringColor: color }}
                  >
                    {isSelected && <Check className="w-5 h-5 text-white/90 drop-shadow-md" />}
                  </button>
                )
              })}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!title.trim() || isSubmitting}
            type="submit"
            className="w-full bg-indigo-600 disabled:bg-slate-300 hover:bg-indigo-700 disabled:text-slate-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 mt-12"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Set Goal"}
          </motion.button>
        </form>
      </main>
    </div>
  );
}
