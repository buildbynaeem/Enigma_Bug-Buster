/* eslint-disable @typescript-eslint/no-explicit-any */
import { google } from 'googleapis';

// Google Calendar API configuration
const SCOPES = ['https://www.googleapis.com/auth/calendar'];
const DISCOVERY_DOC = 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest';

interface CalendarEvent {
  summary: string;
  description?: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  reminders: {
    useDefault: boolean;
    overrides?: Array<{
      method: 'email' | 'popup';
      minutes: number;
    }>;
  };
}

// Extend Window interface to include gapi
declare global {
  interface Window {
    gapi: {
      load: (apis: string, callback: () => void) => void;
      client: {
        init: (config: any) => Promise<void>;
        calendar: {
          events: {
            insert: (params: any) => Promise<any>;
          };
        };
      };
      auth2: {
        getAuthInstance: () => {
          isSignedIn: {
            get: () => boolean;
          };
          signIn: () => Promise<void>;
          signOut: () => Promise<void>;
        };
      };
    };
  }
}

class GoogleCalendarService {
  private gapi: typeof window.gapi | null = null;
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      // Load the Google API client
      await this.loadGoogleAPI();
      
      // Initialize the API client
      await window.gapi.load('client:auth2', async () => {
        await window.gapi.client.init({
          apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
          clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          discoveryDocs: [DISCOVERY_DOC],
          scope: SCOPES.join(' ')
        });
        
        this.gapi = window.gapi;
        this.isInitialized = true;
      });
    } catch (error) {
      console.error('Failed to initialize Google Calendar API:', error);
      throw error;
    }
  }

  private loadGoogleAPI(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.gapi) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google API'));
      document.head.appendChild(script);
    });
  }

  async signIn(): Promise<boolean> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const authInstance = this.gapi.auth2.getAuthInstance();
      if (authInstance.isSignedIn.get()) {
        return true;
      }

      await authInstance.signIn();
      return authInstance.isSignedIn.get();
    } catch (error) {
      console.error('Google Calendar sign-in failed:', error);
      return false;
    }
  }

  async signOut(): Promise<void> {
    if (!this.isInitialized) return;

    try {
      const authInstance = this.gapi.auth2.getAuthInstance();
      await authInstance.signOut();
    } catch (error) {
      console.error('Google Calendar sign-out failed:', error);
    }
  }

  isSignedIn(): boolean {
    if (!this.isInitialized || !this.gapi) return false;
    
    const authInstance = this.gapi.auth2.getAuthInstance();
    return authInstance.isSignedIn.get();
  }

  async createEvent(event: CalendarEvent): Promise<string | null> {
    if (!this.isSignedIn()) {
      throw new Error('User not signed in to Google Calendar');
    }

    try {
      const response = await this.gapi.client.calendar.events.insert({
        calendarId: 'primary',
        resource: event
      });

      return response.result.id;
    } catch (error) {
      console.error('Failed to create calendar event:', error);
      throw error;
    }
  }

  async createMedicationReminder(
    medicationName: string,
    dosage: string,
    time: string,
    foodTiming?: string
  ): Promise<string | null> {
    const now = new Date();
    const [hours, minutes] = time.split(':').map(Number);
    
    // Create event for today at the specified time
    const eventStart = new Date(now);
    eventStart.setHours(hours, minutes, 0, 0);
    
    // If the time has already passed today, schedule for tomorrow
    if (eventStart < now) {
      eventStart.setDate(eventStart.getDate() + 1);
    }

    const eventEnd = new Date(eventStart);
    eventEnd.setMinutes(eventEnd.getMinutes() + 15); // 15-minute duration

    const foodTimingText = foodTiming 
      ? ` (${foodTiming.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())})` 
      : '';

    const event: CalendarEvent = {
      summary: `💊 ${medicationName} - ${dosage}${foodTimingText}`,
      description: `Medication reminder: Take ${dosage} of ${medicationName}${foodTimingText}`,
      start: {
        dateTime: eventStart.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      },
      end: {
        dateTime: eventEnd.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      },
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'popup', minutes: 10 },
          { method: 'popup', minutes: 0 }
        ]
      }
    };

    return await this.createEvent(event);
  }

  async createRecurringMedicationSchedule(
    medicationName: string,
    dosage: string,
    times: string[],
    foodTiming?: string
  ): Promise<string[]> {
    const eventIds: string[] = [];

    for (const time of times) {
      try {
        const eventId = await this.createMedicationReminder(
          medicationName,
          dosage,
          time,
          foodTiming
        );
        if (eventId) {
          eventIds.push(eventId);
        }
      } catch (error) {
        console.error(`Failed to create reminder for ${time}:`, error);
      }
    }

    return eventIds;
  }
}

export const googleCalendarService = new GoogleCalendarService();
export type { CalendarEvent };