import React from 'react';
import { motion } from "motion/react";
import { Plus, Flame, Trophy, Check, ArrowRight, Loader2, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useGoals } from "../hooks/useGoals";
import { useNavigate } from "react-router-dom";
import { Goal } from "../types";
import { cn } from "../lib/utils";
import * as Icons from "lucide-react";

interface GoalCardProps {
  goal: Goal;
  onMarkDone: (g: Goal) => void;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, onMarkDone }) => {
  const IconComponent = (Icons as any)[goal.icon] || Icons.Code;

  
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const isDoneToday = goal.lastCompletedDate === todayStr;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-slate-100 shadow-sm hover:shadow-md rounded-3xl p-6 flex items-center justify-between gap-4 transition-shadow"
    >
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${goal.color}20`, color: goal.color }}
        >
          <IconComponent className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 text-lg">{goal.title}</h4>
          <div className="flex gap-3 mt-1">
            <span className="flex items-center text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full text-xs font-bold gap-1">
              <Flame className="w-3 h-3" /> {goal.streak} Day
            </span>
            {goal.longestStreak > 0 && (
              <span className="flex items-center text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full text-xs font-bold gap-1 border border-slate-100">
                <Trophy className="w-3 h-3 text-yellow-500" /> {goal.longestStreak} Best
              </span>
            )}
          </div>
        </div>
      </div>
      
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onMarkDone(goal)}
        disabled={isDoneToday}
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all",
          isDoneToday 
            ? "bg-emerald-100 text-emerald-500 border border-emerald-200 shadow-sm" 
            : "bg-slate-50 text-slate-400 border border-slate-200 hover:bg-slate-100 hover:text-slate-600"
        )}
      >
        <Check className={cn("w-6 h-6", isDoneToday ? "opacity-100" : "opacity-50")} />
      </motion.button>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { goals, loading, markGoalDone } = useGoals();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-24">
      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between sticky top-0 bg-white border-b border-slate-200 z-20">
        <div>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Welcome back</p>
          <h1 className="text-2xl font-black text-slate-800 mt-1">
            {user?.displayName?.split(' ')[0] || "Tracker"}
          </h1>
        </div>
        <button 
          onClick={signOut}
          className="p-2 text-slate-500 hover:text-slate-700 transition-colors bg-slate-50 border border-slate-200 rounded-full shadow-sm"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-6 max-w-2xl mx-auto space-y-6 mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-800">My Progress</h2>
          <button 
            onClick={() => navigate('/create')}
            className="px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-bold flex items-center gap-1 hover:bg-indigo-100 transition-colors"
          >
            Add New <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          </div>
        ) : goals.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 border-dashed rounded-3xl p-10 flex flex-col items-center text-center shadow-sm"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
              <Plus className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No goals yet</h3>
            <p className="text-slate-500 max-w-[250px] mb-6">Create your first goal to start building tracking streaks.</p>
            <button 
              onClick={() => navigate('/create')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-100"
            >
              Create Goal
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="space-y-4">
            {goals.map(goal => (
              <GoalCard key={goal.id} goal={goal} onMarkDone={markGoalDone} />
            ))}
          </motion.div>
        )}
      </main>
      
      {/* Floating Action Button for Mobile */}
      {goals.length > 0 && (
         <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/create')}
            className="fixed bottom-8 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-200 z-30"
          >
            <Plus className="w-6 h-6" />
         </motion.button>
      )}
    </div>
  );
}
