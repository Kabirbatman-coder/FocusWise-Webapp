import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../api/mockData';
import { mockUser } from '../api/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  completeOnboarding: (data: Partial<User>) => void;
  completeEnergyCalibration: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (_email: string, _password: string) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For demo purposes, any email/password combination works
        set({
          user: mockUser,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      signup: async (name: string, email: string, _password: string) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newUser: User = {
          ...mockUser,
          id: `user-${Date.now()}`,
          name,
          email,
          onboardingCompleted: false,
          energyCalibrationCompleted: false,
        };
        
        set({
          user: newUser,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({
            user: { ...user, ...updates },
          });
        }
      },

      completeOnboarding: (data: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              ...data,
              onboardingCompleted: true,
            },
          });
        }
      },

      completeEnergyCalibration: () => {
        const { user } = get();
        if (user) {
          set({
            user: {
              ...user,
              energyCalibrationCompleted: true,
            },
          });
        }
      },
    }),
    {
      name: 'focuswise-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
