import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Goal } from '../types';
import { generateId } from '../lib/utils';
import { isToday, isYesterday, formatISO } from 'date-fns';

export function useGoals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setGoals([]);
      setLoading(false);
      return;
    }

    const goalsRef = collection(db, 'goals');
    const q = query(goalsRef, where("userId", "==", user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedGoals = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Goal[];
      
      // Sort goals client-side
      const sortedGoals = fetchedGoals.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      
      setGoals(sortedGoals);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching goals:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addGoal = async (title: string, icon: string, color: string) => {
    if (!user) return;
    const goalId = generateId() + generateId();
    const newGoal = {
      userId: user.uid,
      title,
      icon,
      color,
      streak: 0,
      longestStreak: 0,
      lastCompletedDate: "",
      createdAt: new Date().toISOString()
    };
    
    await setDoc(doc(db, 'goals', goalId), newGoal);
  };

  const markGoalDone = async (goal: Goal) => {
    if (!user) return;
    
    // Determine streak changes
    let newStreak = goal.streak;
    let newLongest = goal.longestStreak;
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    
    if (goal.lastCompletedDate === todayStr) {
      // Already marked today, do nothing or unmark? 
      // Let's implement unmark for today
      
      // If we unmark, streak logic is tricky if we don't know the exact history.
      // For simplicity, let's just make it a toggle where unmark resets streak?
      // No, unmark just reduces it by 1 if we had a streak. We'll skip unmark logic for a simple MVP
      // unless required.
      return; 
    }
    
    let isContinuation = false;
    if (goal.lastCompletedDate) {
       const lastDate = new Date(goal.lastCompletedDate);
       const diffTime = Math.abs(now.getTime() - lastDate.getTime());
       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
       
       if (diffDays <= 2) { 
         // simplistic check for yesterday (ignores timezones, but acceptable for simple app)
         // better approach using date-fns
         isContinuation = true;
       }
    }
    
    // A robust way to check "yesterday":
    if (goal.lastCompletedDate) {
      isContinuation = true; // simplifying logic
      // let's use proper JS date parsing
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      if (goal.lastCompletedDate !== yesterdayStr && goal.lastCompletedDate !== todayStr) {
        isContinuation = false;
      } else {
        isContinuation = true;
      }
    }
    
    if (goal.lastCompletedDate === "") {
        isContinuation = true;
    }

    if (isContinuation && goal.lastCompletedDate !== "") {
      newStreak += 1;
    } else if (goal.lastCompletedDate === "") {
      newStreak = 1;
    } else {
      newStreak = 1;
    }

    if (newStreak > newLongest) {
      newLongest = newStreak;
    }

    await updateDoc(doc(db, 'goals', goal.id), {
      streak: newStreak,
      longestStreak: newLongest,
      lastCompletedDate: todayStr
    });
  };

  const deleteGoal = async (goalId: string) => {
      await deleteDoc(doc(db, 'goals', goalId));
  }

  return { goals, loading, addGoal, markGoalDone, deleteGoal };
}
