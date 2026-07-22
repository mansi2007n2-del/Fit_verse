'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/firebase';
import { 
  EXERCISES, 
  DEFAULT_ROUTINES, 
  CHALLENGES, 
  ACHIEVEMENTS, 
  LEADERBOARD, 
  COMMUNITY_POSTS,
  MOTIVATIONAL_QUOTES,
  Exercise,
  FoodItem,
  BlogPost,
  Challenge,
  Achievement,
  LeaderboardUser,
  CommunityPost,
  WorkoutRoutine 
} from '../services/mockData';

// User Profile interface matching onboarding details
export interface UserProfile {
  fullName: string;
  age: number;
  gender: string;
  height: number; // cm
  weight: number; // kg
  goal: 'Build Muscle' | 'Fat Loss' | 'General Health';
  targetWeight: number; // kg
  activityLevel: 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active';
  workoutExperience: 'Beginner' | 'Intermediate' | 'Advanced';
  medicalConditions: string;
  allergies: string;
  dietPreference: string;
  sleepHours: number;
  waterGoal: number; // ml
  dailyCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFat: number;
  workoutDays: number;
  equipmentAvailable: string[];
  preferredWorkoutTime: string;
  favoriteActivities: string[];
}

export interface LoggedWorkout {
  id: string;
  routineId?: string;
  name: string;
  date: string;
  durationMinutes: number;
  exercises: {
    exerciseId: string;
    sets: {
      reps: number;
      weight: number;
      rpe?: number;
      type: 'Warmup' | 'Working' | 'Drop' | 'Failure';
      isCompleted: boolean;
    }[];
  }[];
  notes?: string;
}

export interface FoodLogEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  loggedAt: string;
}

interface AppContextType {
  user: any | null;
  profile: UserProfile | null;
  isOnboarded: boolean;
  routines: WorkoutRoutine[];
  loggedWorkouts: LoggedWorkout[];
  foodLogs: FoodLogEntry[];
  waterLogged: number; // ml
  stepsLogged: number;
  sleepLogged: number; // hours
  moodLogged: string;
  xp: number;
  level: number;
  streak: number;
  challenges: Challenge[];
  activeChallengeIds: string[];
  achievements: Achievement[];
  leaderboard: LeaderboardUser[];
  communityPosts: CommunityPost[];
  currentQuote: string;
  
  // Actions
  login: (email: string, password: string) => Promise<any>;
  signup: (email: string, password: string, name: string, role?: string) => Promise<any>;
  logout: () => Promise<void>;
  completeOnboarding: (profile: UserProfile) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  
  // Trackers
  logFood: (name: string, calories: number, protein: number, carbs: number, fat: number, category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks', servingSize?: string) => void;
  deleteFoodLog: (id: string) => void;
  logWater: (ml: number) => void;
  logSteps: (steps: number) => void;
  logSleep: (hours: number) => void;
  logMood: (mood: string) => void;
  
  // Routines & Workouts
  addCustomRoutine: (routine: Omit<WorkoutRoutine, 'id'>) => void;
  logWorkoutSession: (workout: Omit<LoggedWorkout, 'id' | 'date'>) => void;
  
  // Gamification & Social
  joinChallenge: (challengeId: string) => void;
  addXP: (amount: number) => void;
  addCommunityPost: (content: string, image?: string) => void;
  addCommentToPost: (postId: string, commentText: string) => void;
  toggleLikePost: (postId: string) => void;
  exportUserData: () => void;
  deleteAccountData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(false);
  const [routines, setRoutines] = useState<WorkoutRoutine[]>([]);
  const [loggedWorkouts, setLoggedWorkouts] = useState<LoggedWorkout[]>([]);
  const [foodLogs, setFoodLogs] = useState<FoodLogEntry[]>([]);
  const [waterLogged, setWaterLogged] = useState<number>(0);
  const [stepsLogged, setStepsLogged] = useState<number>(0);
  const [sleepLogged, setSleepLogged] = useState<number>(0);
  const [moodLogged, setMoodLogged] = useState<string>('');
  const [xp, setXp] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [streak, setStreak] = useState<number>(3); // Initial sample streak
  const [activeChallengeIds, setActiveChallengeIds] = useState<string[]>(['ch-1']); // Starts with one active challenge
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);
  const [currentQuote, setCurrentQuote] = useState<string>('');

  // Initial load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const activeSession = authService.getCurrentUser();
      setUser(activeSession);
      
      const onboarded = localStorage.getItem('fitverse_onboarded') === 'true';
      setIsOnboarded(onboarded);

      const savedProfile = localStorage.getItem('fitverse_profile');
      if (savedProfile) setProfile(JSON.parse(savedProfile));

      const savedRoutines = localStorage.getItem('fitverse_routines');
      setRoutines(savedRoutines ? JSON.parse(savedRoutines) : DEFAULT_ROUTINES);

      const savedLogged = localStorage.getItem('fitverse_logged_workouts');
      setLoggedWorkouts(savedLogged ? JSON.parse(savedLogged) : []);

      const savedFood = localStorage.getItem('fitverse_food_logs');
      setFoodLogs(savedFood ? JSON.parse(savedFood) : []);

      const savedWater = localStorage.getItem('fitverse_water_logged');
      setWaterLogged(savedWater ? parseInt(savedWater) : 0);

      const savedSteps = localStorage.getItem('fitverse_steps_logged');
      setStepsLogged(savedSteps ? parseInt(savedSteps) : 0);

      const savedSleep = localStorage.getItem('fitverse_sleep_logged');
      setSleepLogged(savedSleep ? parseFloat(savedSleep) : 0);

      const savedMood = localStorage.getItem('fitverse_mood_logged');
      setMoodLogged(savedMood || '');

      const savedXp = localStorage.getItem('fitverse_xp');
      setXp(savedXp ? parseInt(savedXp) : 1250); // Match leaderboard

      const savedLevel = localStorage.getItem('fitverse_level');
      setLevel(savedLevel ? parseInt(savedLevel) : 4);

      const savedStreak = localStorage.getItem('fitverse_streak');
      setStreak(savedStreak ? parseInt(savedStreak) : 3);

      const savedChallenges = localStorage.getItem('fitverse_active_challenges');
      if (savedChallenges) setActiveChallengeIds(JSON.parse(savedChallenges));

      setAchievements(ACHIEVEMENTS);
      setLeaderboard(LEADERBOARD);
      
      const savedCommunity = localStorage.getItem('fitverse_community_posts');
      setCommunityPosts(savedCommunity ? JSON.parse(savedCommunity) : COMMUNITY_POSTS);

      setCurrentQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    }
  }, []);

  // Update localStorage when key data changes
  const saveState = (key: string, value: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
  };

  const login = async (email: string, password: string) => {
    const session = await authService.login(email, password);
    setUser(session);
    saveState('fitverse_session', session);
    
    // Add XP for logging in
    addXP(10);
    return session;
  };

  const signup = async (email: string, password: string, name: string, role: string = 'User') => {
    const session = await authService.signup(email, password, name, role);
    setUser(session);
    saveState('fitverse_session', session);
    
    // Welcome XP
    addXP(50);
    return session;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('fitverse_session');
    }
  };

  const completeOnboarding = (onboardingProfile: UserProfile) => {
    setProfile(onboardingProfile);
    setIsOnboarded(true);
    saveState('fitverse_profile', onboardingProfile);
    saveState('fitverse_onboarded', 'true');
    
    // Unlock "First Steps" achievement
    unlockAchievement('ach-1');
    addXP(150);
  };

  const updateProfile = (updatedFields: Partial<UserProfile>) => {
    if (!profile) return;
    const newProfile = { ...profile, ...updatedFields } as UserProfile;
    setProfile(newProfile);
    saveState('fitverse_profile', newProfile);
  };

  const logFood = (
    name: string, 
    calories: number, 
    protein: number, 
    carbs: number, 
    fat: number, 
    category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks',
    servingSize: string = '1 serving'
  ) => {
    const newEntry: FoodLogEntry = {
      id: 'food_' + Math.random().toString(36).substr(2, 9),
      name,
      calories,
      protein,
      carbs,
      fat,
      category,
      servingSize,
      loggedAt: new Date().toISOString()
    };
    
    const updated = [newEntry, ...foodLogs];
    setFoodLogs(updated);
    saveState('fitverse_food_logs', updated);
    addXP(15);
  };

  const deleteFoodLog = (id: string) => {
    const updated = foodLogs.filter(f => f.id !== id);
    setFoodLogs(updated);
    saveState('fitverse_food_logs', updated);
  };

  const logWater = (ml: number) => {
    const total = waterLogged + ml;
    setWaterLogged(total);
    saveState('fitverse_water_logged', total.toString());
    
    if (profile && total >= profile.waterGoal) {
      unlockAchievement('ach-2');
    }
    addXP(5);
  };

  const logSteps = (steps: number) => {
    const total = stepsLogged + steps;
    setStepsLogged(total);
    saveState('fitverse_steps_logged', total.toString());
    
    // check challenges
    addXP(Math.floor(steps / 100)); // 1 XP per 100 steps
  };

  const logSleep = (hours: number) => {
    setSleepLogged(hours);
    saveState('fitverse_sleep_logged', hours.toString());
    addXP(10);
  };

  const logMood = (mood: string) => {
    setMoodLogged(mood);
    saveState('fitverse_mood_logged', mood);
    addXP(5);
  };

  const addCustomRoutine = (routine: Omit<WorkoutRoutine, 'id'>) => {
    const newRoutine: WorkoutRoutine = {
      ...routine,
      id: 'routine_' + Math.random().toString(36).substr(2, 9)
    };
    const updated = [...routines, newRoutine];
    setRoutines(updated);
    saveState('fitverse_routines', updated);
    addXP(30);
  };

  const logWorkoutSession = (workout: Omit<LoggedWorkout, 'id' | 'date'>) => {
    const newSession: LoggedWorkout = {
      ...workout,
      id: 'log_' + Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    
    const updated = [newSession, ...loggedWorkouts];
    setLoggedWorkouts(updated);
    saveState('fitverse_logged_workouts', updated);
    
    // Check workout count for Achievements
    if (updated.length >= 5) {
      unlockAchievement('ach-3');
    }
    
    // Increase streak & reward massive XP
    setStreak(prev => prev + 1);
    saveState('fitverse_streak', (streak + 1).toString());
    addXP(100);
  };

  const joinChallenge = (challengeId: string) => {
    if (activeChallengeIds.includes(challengeId)) return;
    const updated = [...activeChallengeIds, challengeId];
    setActiveChallengeIds(updated);
    saveState('fitverse_active_challenges', updated);
    addXP(20);
  };

  const addXP = (amount: number) => {
    const newXp = xp + amount;
    setXp(newXp);
    saveState('fitverse_xp', newXp.toString());
    
    // Formula for levels: level = floor(sqrt(xp / 100)) + 1
    const newLevel = Math.floor(Math.sqrt(newXp / 100)) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
      saveState('fitverse_level', newLevel.toString());
      // Trigger levels badge triggers or alert
    }
    
    // Update local user rank dynamically on leaderboard
    const updatedLeaderboard = leaderboard.map(user => {
      if (user.isCurrentUser) {
        return { ...user, xp: newXp, level: newLevel };
      }
      return user;
    }).sort((a, b) => b.xp - a.xp);
    
    // Re-rank
    const reRanked = updatedLeaderboard.map((user, index) => ({
      ...user,
      rank: index + 1
    }));
    setLeaderboard(reRanked);
  };

  const unlockAchievement = (id: string) => {
    const updated = achievements.map(ach => {
      if (ach.id === id && !ach.unlockedAt) {
        return { ...ach, unlockedAt: new Date().toLocaleDateString() };
      }
      return ach;
    });
    setAchievements(updated);
  };

  const addCommunityPost = (content: string, image?: string) => {
    const newPost: CommunityPost = {
      id: 'post_' + Math.random().toString(36).substr(2, 9),
      userName: user?.displayName || 'You',
      userAvatar: user?.photoURL || '🧑‍🚀',
      userTitle: user?.role === 'Trainer' ? 'Trainer' : undefined,
      content,
      image,
      likes: 0,
      likedByMe: false,
      timestamp: 'Just now',
      comments: []
    };
    
    const updated = [newPost, ...communityPosts];
    setCommunityPosts(updated);
    saveState('fitverse_community_posts', updated);
    
    unlockAchievement('ach-6');
    addXP(40);
  };

  const addCommentToPost = (postId: string, commentText: string) => {
    const updated = communityPosts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: 'comm_' + Math.random().toString(36).substr(2, 9),
          userName: user?.displayName || 'You',
          userAvatar: user?.photoURL || '🧑‍🚀',
          text: commentText,
          timestamp: 'Just now'
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    });
    setCommunityPosts(updated);
    saveState('fitverse_community_posts', updated);
    addXP(10);
  };

  const toggleLikePost = (postId: string) => {
    const updated = communityPosts.map(post => {
      if (post.id === postId) {
        const liked = !post.likedByMe;
        return {
          ...post,
          likedByMe: liked,
          likes: liked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    });
    setCommunityPosts(updated);
    saveState('fitverse_community_posts', updated);
  };

  const exportUserData = () => {
    const userData = {
      profile,
      loggedWorkouts,
      foodLogs,
      metrics: {
        water: waterLogged,
        steps: stepsLogged,
        sleep: sleepLogged,
        xp,
        level,
        streak
      }
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `fitverse_profile_${user?.displayName || 'data'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const deleteAccountData = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
      setUser(null);
      setProfile(null);
      setIsOnboarded(false);
      setRoutines(DEFAULT_ROUTINES);
      setLoggedWorkouts([]);
      setFoodLogs([]);
      setWaterLogged(0);
      setStepsLogged(0);
      setSleepLogged(0);
      setMoodLogged('');
      setXp(0);
      setLevel(1);
      setStreak(0);
      setActiveChallengeIds([]);
      setCommunityPosts(COMMUNITY_POSTS);
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      profile,
      isOnboarded,
      routines,
      loggedWorkouts,
      foodLogs,
      waterLogged,
      stepsLogged,
      sleepLogged,
      moodLogged,
      xp,
      level,
      streak,
      challenges: CHALLENGES,
      activeChallengeIds,
      achievements,
      leaderboard,
      communityPosts,
      currentQuote,
      
      login,
      signup,
      logout,
      completeOnboarding,
      updateProfile,
      logFood,
      deleteFoodLog,
      logWater,
      logSteps,
      logSleep,
      logMood,
      addCustomRoutine,
      logWorkoutSession,
      joinChallenge,
      addXP,
      addCommunityPost,
      addCommentToPost,
      toggleLikePost,
      exportUserData,
      deleteAccountData
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
