import { useState, useEffect } from 'react';
import { googleCalendarService } from '@/lib/googleCalendar';
import { toast } from 'sonner';

interface UseGoogleCalendarReturn {
  isSignedIn: boolean;
  isLoading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  createMedicationReminder: (
    medicationName: string,
    dosage: string,
    time: string,
    foodTiming?: string
  ) => Promise<string | null>;
  createMedicationSchedule: (
    medicationName: string,
    dosage: string,
    times: string[],
    foodTiming?: string
  ) => Promise<string[]>;
}

export const useGoogleCalendar = (): UseGoogleCalendarReturn => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeCalendar = async () => {
      try {
        await googleCalendarService.initialize();
        setIsSignedIn(googleCalendarService.isSignedIn());
      } catch (error) {
        console.error('Failed to initialize Google Calendar:', error);
        toast.error('Failed to initialize Google Calendar');
      } finally {
        setIsLoading(false);
      }
    };

    initializeCalendar();
  }, []);

  const signIn = async () => {
    setIsLoading(true);
    try {
      const success = await googleCalendarService.signIn();
      if (success) {
        setIsSignedIn(true);
        toast.success('Successfully connected to Google Calendar');
      } else {
        toast.error('Failed to sign in to Google Calendar');
      }
    } catch (error) {
      console.error('Sign-in error:', error);
      toast.error('Failed to sign in to Google Calendar');
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await googleCalendarService.signOut();
      setIsSignedIn(false);
      toast.success('Disconnected from Google Calendar');
    } catch (error) {
      console.error('Sign-out error:', error);
      toast.error('Failed to sign out from Google Calendar');
    } finally {
      setIsLoading(false);
    }
  };

  const createMedicationReminder = async (
    medicationName: string,
    dosage: string,
    time: string,
    foodTiming?: string
  ): Promise<string | null> => {
    if (!isSignedIn) {
      toast.error('Please sign in to Google Calendar first');
      return null;
    }

    try {
      const eventId = await googleCalendarService.createMedicationReminder(
        medicationName,
        dosage,
        time,
        foodTiming
      );
      
      if (eventId) {
        toast.success(`Calendar reminder created for ${medicationName}`);
      }
      
      return eventId;
    } catch (error) {
      console.error('Failed to create calendar reminder:', error);
      toast.error('Failed to create calendar reminder');
      return null;
    }
  };

  const createMedicationSchedule = async (
    medicationName: string,
    dosage: string,
    times: string[],
    foodTiming?: string
  ): Promise<string[]> => {
    if (!isSignedIn) {
      toast.error('Please sign in to Google Calendar first');
      return [];
    }

    try {
      const eventIds = await googleCalendarService.createRecurringMedicationSchedule(
        medicationName,
        dosage,
        times,
        foodTiming
      );
      
      if (eventIds.length > 0) {
        toast.success(`Created ${eventIds.length} calendar reminders for ${medicationName}`);
      }
      
      return eventIds;
    } catch (error) {
      console.error('Failed to create medication schedule:', error);
      toast.error('Failed to create medication schedule');
      return [];
    }
  };

  return {
    isSignedIn,
    isLoading,
    signIn,
    signOut,
    createMedicationReminder,
    createMedicationSchedule
  };
};