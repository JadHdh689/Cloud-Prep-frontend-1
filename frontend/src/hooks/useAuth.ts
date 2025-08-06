import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isAdmin: boolean;
  courses: string[];
  progress: Record<string, number>;
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProgress: (courseId: string, progress: number) => void;
}

// Mock users for demo
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "admin@aws.com",
    isAdmin: true,
    courses: ["aws-basics", "advanced-aws"],
    progress: { "aws-basics": 75, "advanced-aws": 30 }
  },
  {
    id: "2", 
    name: "Jane Smith",
    email: "student@aws.com",
    isAdmin: false,
    courses: ["aws-basics"],
    progress: { "aws-basics": 45 }
  }
];

export const useAuth = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const user = mockUsers.find(u => u.email === email);
        
        if (user && password === "password") {
          set({ user, isLoading: false });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },
      
      logout: () => {
        set({ user: null });
      },
      
      updateProgress: (courseId: string, progress: number) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              progress: {
                ...user.progress,
                [courseId]: progress
              }
            }
          });
        }
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);