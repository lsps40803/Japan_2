export enum ActivityType {
  Sightseeing = 'SIGHTSEEING',
  Food = 'FOOD',
  Transport = 'TRANSPORT',
  Accommodation = 'HOTEL',
  Shopping = 'SHOPPING',
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description?: string;
  location: string; // Used for Google Maps query
  type: ActivityType;
  notes?: string[]; // E.g., "Must eat: Pudding"
}

export interface DaySchedule {
  date: string; // "05.03"
  dayOfWeek: string; // "Wed"
  title: string; // "Arrival & Wisteria"
  items: ItineraryItem[];
}

export interface FlightInfo {
  date: string;
  airline: string;
  flightNumber: string;
  route: string;
  time: string;
  terminal?: string;
}

export interface Expense {
  id: string;
  item: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Shopping' | 'Hotel' | 'Other';
}

export interface GuideResponse {
  story: string;
  mustEat: string[];
  mustBuy: string[];
  tips: string;
}