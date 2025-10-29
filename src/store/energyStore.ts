import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EnergyReading, EnergyInsight } from '../api/mockData';
import { mockEnergyReadings, mockEnergyInsights } from '../api/mockData';

interface EnergyState {
  readings: EnergyReading[];
  insights: EnergyInsight[];
  currentReading: number | null;
  calibrationDay: number; // 1-7 for calibration week
  isCalibrating: boolean;
  addReading: (level: number, notes?: string) => void;
  updateCurrentReading: (level: number) => void;
  getEnergyForTimeRange: (startDate: Date, endDate: Date) => EnergyReading[];
  getAverageEnergyForHour: (hour: number) => number;
  getEnergyTrend: () => 'increasing' | 'decreasing' | 'stable';
  startCalibration: () => void;
  completeCalibration: () => void;
  nextCalibrationDay: () => void;
}

export const useEnergyStore = create<EnergyState>()(
  persist(
    (set, get) => ({
      readings: mockEnergyReadings,
      insights: mockEnergyInsights,
      currentReading: null,
      calibrationDay: 1,
      isCalibrating: false,

      addReading: (level: number, notes?: string) => {
        const newReading: EnergyReading = {
          id: `reading-${Date.now()}`,
          timestamp: new Date(),
          level,
          notes,
        };

        set(state => ({
          readings: [...state.readings, newReading],
          currentReading: level,
        }));
      },

      updateCurrentReading: (level: number) => {
        set({ currentReading: level });
      },

      getEnergyForTimeRange: (startDate: Date, endDate: Date) => {
        const { readings } = get();
        return readings.filter(reading => {
          const timestamp = reading.timestamp instanceof Date ? reading.timestamp : new Date(reading.timestamp);
          return timestamp >= startDate && timestamp <= endDate;
        });
      },

      getAverageEnergyForHour: (hour: number) => {
        const { readings } = get();
        const readingsForHour = readings.filter(reading => {
          const timestamp = reading.timestamp instanceof Date ? reading.timestamp : new Date(reading.timestamp);
          return timestamp.getHours() === hour;
        });
        
        if (readingsForHour.length === 0) return 0;
        
        const sum = readingsForHour.reduce((acc, reading) => acc + reading.level, 0);
        return sum / readingsForHour.length;
      },

      getEnergyTrend: () => {
        const { readings } = get();
        if (readings.length < 2) return 'stable';
        
        const recent = readings.slice(-7); // Last 7 readings
        const older = readings.slice(-14, -7); // Previous 7 readings
        
        if (recent.length === 0 || older.length === 0) return 'stable';
        
        const recentAvg = recent.reduce((acc, r) => acc + r.level, 0) / recent.length;
        const olderAvg = older.reduce((acc, r) => acc + r.level, 0) / older.length;
        
        const difference = recentAvg - olderAvg;
        
        if (difference > 0.5) return 'increasing';
        if (difference < -0.5) return 'decreasing';
        return 'stable';
      },

      startCalibration: () => {
        set({
          isCalibrating: true,
          calibrationDay: 1,
        });
      },

      completeCalibration: () => {
        set({
          isCalibrating: false,
          calibrationDay: 8, // Completed
        });
      },

      nextCalibrationDay: () => {
        const { calibrationDay } = get();
        if (calibrationDay < 7) {
          set({ calibrationDay: calibrationDay + 1 });
        } else {
          get().completeCalibration();
        }
      },
    }),
    {
      name: 'focuswise-energy',
      partialize: (state) => ({
        readings: state.readings,
        calibrationDay: state.calibrationDay,
        isCalibrating: state.isCalibrating,
      }),
      // Handle Date serialization/deserialization
      serialize: (state) => {
        return JSON.stringify({
          ...state,
          readings: state.readings.map(reading => ({
            ...reading,
            timestamp: reading.timestamp instanceof Date ? reading.timestamp.toISOString() : reading.timestamp
          }))
        });
      },
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return {
          ...parsed,
          readings: parsed.readings?.map((reading: any) => ({
            ...reading,
            timestamp: new Date(reading.timestamp)
          })) || []
        };
      }
    }
  )
);
