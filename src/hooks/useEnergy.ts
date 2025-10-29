import { useMemo } from 'react';
import { useEnergyStore } from '../store/energyStore';
import { format, startOfWeek, endOfWeek, startOfDay, endOfDay } from 'date-fns';

export const useEnergy = () => {
  const {
    readings,
    insights,
    currentReading,
    calibrationDay,
    isCalibrating,
    addReading,
    updateCurrentReading,
    getEnergyForTimeRange,
    getAverageEnergyForHour,
    getEnergyTrend,
    startCalibration,
    completeCalibration,
    nextCalibrationDay,
  } = useEnergyStore();

  // Calculate daily energy data for charts
  const dailyEnergyData = useMemo(() => {
    const today = new Date();
    const startOfToday = startOfDay(today);
    const endOfToday = endOfDay(today);
    
    const todayReadings = getEnergyForTimeRange(startOfToday, endOfToday);
    
    // Create hourly data points from 9 AM to 9 PM
    const hours = Array.from({ length: 13 }, (_, i) => i + 9); // 9 AM to 9 PM
    
    return hours.map(hour => {
      const hourReadings = todayReadings.filter(r => {
        const timestamp = r.timestamp instanceof Date ? r.timestamp : new Date(r.timestamp);
        return timestamp.getHours() === hour;
      });
      const averageEnergy = hourReadings.length > 0 
        ? hourReadings.reduce((sum, r) => sum + r.level, 0) / hourReadings.length
        : getAverageEnergyForHour(hour);
      
      return {
        hour,
        time: format(new Date().setHours(hour, 0, 0, 0), 'ha'),
        energy: Math.round(averageEnergy * 10) / 10,
        color: getEnergyColor(averageEnergy),
      };
    });
  }, [readings, getEnergyForTimeRange, getAverageEnergyForHour]);

  // Calculate weekly energy data
  const weeklyEnergyData = useMemo(() => {
    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    
    const weekReadings = getEnergyForTimeRange(weekStart, weekEnd);
    
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    return daysOfWeek.map((day, index) => {
      const dayStart = new Date(weekStart);
      dayStart.setDate(dayStart.getDate() + index);
      const dayEnd = endOfDay(dayStart);
      
      const dayReadings = weekReadings.filter(r => {
        const timestamp = r.timestamp instanceof Date ? r.timestamp : new Date(r.timestamp);
        return timestamp >= dayStart && timestamp <= dayEnd;
      });
      
      const averageEnergy = dayReadings.length > 0
        ? dayReadings.reduce((sum, r) => sum + r.level, 0) / dayReadings.length
        : 0;
      
      return {
        day,
        energy: Math.round(averageEnergy * 10) / 10,
        color: getEnergyColor(averageEnergy),
      };
    });
  }, [readings, getEnergyForTimeRange]);

  // Get peak energy times
  const peakEnergyTimes = useMemo(() => {
    const hourlyAverages = Array.from({ length: 13 }, (_, i) => ({
      hour: i + 9,
      average: getAverageEnergyForHour(i + 9),
    }));
    
    const sortedByEnergy = hourlyAverages.sort((a, b) => b.average - a.average);
    return sortedByEnergy.slice(0, 3).map(item => ({
      time: format(new Date().setHours(item.hour, 0, 0, 0), 'ha'),
      energy: Math.round(item.average * 10) / 10,
    }));
  }, [getAverageEnergyForHour]);

  // Get energy statistics
  const energyStats = useMemo(() => {
    if (readings.length === 0) {
      return {
        average: 0,
        highest: 0,
        lowest: 0,
        trend: 'stable' as const,
      };
    }

    const levels = readings.map(r => r.level);
    const average = levels.reduce((sum, level) => sum + level, 0) / levels.length;
    const highest = Math.max(...levels);
    const lowest = Math.min(...levels);
    const trend = getEnergyTrend();

    return {
      average: Math.round(average * 10) / 10,
      highest,
      lowest,
      trend,
    };
  }, [readings, getEnergyTrend]);

  return {
    // State
    readings,
    insights,
    currentReading,
    calibrationDay,
    isCalibrating,
    
    // Computed data
    dailyEnergyData,
    weeklyEnergyData,
    peakEnergyTimes,
    energyStats,
    
    // Actions
    addReading,
    updateCurrentReading,
    startCalibration,
    completeCalibration,
    nextCalibrationDay,
    
    // Utilities
    getEnergyForTimeRange,
    getAverageEnergyForHour,
    getEnergyTrend,
  };
};

// Helper function to get color based on energy level
export const getEnergyColor = (level: number): string => {
  if (level >= 8) return 'from-green-400 to-green-600'; // High energy
  if (level >= 6) return 'from-yellow-400 to-yellow-600'; // Medium energy
  if (level >= 4) return 'from-orange-400 to-orange-600'; // Low-medium energy
  return 'from-red-400 to-red-600'; // Low energy
};

// Helper function to get energy zone classification
export const getEnergyZone = (level: number): 'high' | 'medium' | 'low' => {
  if (level >= 7) return 'high';
  if (level >= 5) return 'medium';
  return 'low';
};
