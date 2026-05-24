export interface User {
  onboarded: boolean;
  createdAt: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  icon: string;
  color: string;
  streak: number;
  longestStreak: number;
  lastCompletedDate: string;
  createdAt: string;
}

export interface Entry {
  id: string;
  date: string;
  createdAt: string;
}
