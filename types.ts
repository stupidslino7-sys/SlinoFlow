
export enum HubType {
  DASHBOARD = 'DASHBOARD',
  PLANNER = 'PLANNER',
  MEMORY = 'MEMORY',
  NOTES = 'NOTES',
  VAULT = 'VAULT',
  UTILITY = 'UTILITY',
  SETTINGS = 'SETTINGS',
}

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  level: 'year' | 'month' | 'week' | 'day';
  date: string;
  duration?: number;
  durationUnit?: 'day' | 'week' | 'month' | 'year';
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'meeting' | 'birthday' | 'reminder' | 'other';
}

export interface NoteGroup {
  id: string;
  name: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
  groupId?: string;
  imageUrl?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  mood: string;
  tags: string[];
}

export interface Credential {
  id: string;
  site: string;
  username: string;
  password: string;
  category?: string;
}

export interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
}
