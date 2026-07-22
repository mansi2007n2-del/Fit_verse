// FitVerse Firebase Client Layer with Mock Fallback

import { EXERCISES, DEFAULT_ROUTINES } from './mockData';

// Config placeholders for real Firebase
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "mock-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "fitverse-mock.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "fitverse-mock",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "fitverse-mock.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "mock-sender-id",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "mock-app-id"
};

// Check if we are running in real Firebase environment
const isRealFirebaseConfigured = 
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY && 
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== "mock-api-key";

// We simulate all operations in LocalStorage if real Firebase is not set up
class LocalStorageAuthService {
  getCurrentUser() {
    if (typeof window === 'undefined') return null;
    const session = localStorage.getItem('fitverse_session');
    if (!session) return null;
    try {
      const parsed = JSON.parse(session);
      return parsed;
    } catch {
      return null;
    }
  }

  async login(email: string, password: string): Promise<any> {
    // Delay to simulate network
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (typeof window === 'undefined') return null;
    const usersRaw = localStorage.getItem('fitverse_users') || '[]';
    const users = JSON.parse(usersRaw);
    
    const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error("No user found with this email address.");
    }
    
    if (user.password !== password) {
      throw new Error("Incorrect password. Please try again.");
    }

    const sessionUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role: user.role || 'User',
      photoURL: user.photoURL || '🧑‍🚀'
    };

    localStorage.setItem('fitverse_session', JSON.stringify(sessionUser));
    return sessionUser;
  }

  async signup(email: string, password: string, name: string, role: string = 'User'): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (typeof window === 'undefined') return null;
    const usersRaw = localStorage.getItem('fitverse_users') || '[]';
    const users = JSON.parse(usersRaw);

    const exists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error("An account already exists with this email.");
    }

    const newUser = {
      uid: 'user_' + Math.random().toString(36).substr(2, 9),
      email: email,
      displayName: name,
      password: password,
      role: role, // 'User' | 'Trainer' | 'Admin'
      photoURL: '🧑‍🚀',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('fitverse_users', JSON.stringify(users));

    const sessionUser = {
      uid: newUser.uid,
      email: newUser.email,
      displayName: newUser.displayName,
      role: newUser.role,
      photoURL: newUser.photoURL
    };

    localStorage.setItem('fitverse_session', JSON.stringify(sessionUser));
    return sessionUser;
  }

  async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('fitverse_session');
    }
  }

  async sendPasswordResetEmail(email: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Mock: Password reset link sent to ${email}`);
  }
}

export const authService = new LocalStorageAuthService();
export const isFirebaseConfigured = isRealFirebaseConfigured;
export { firebaseConfig };
