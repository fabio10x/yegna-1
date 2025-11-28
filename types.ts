import React from 'react';

export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  isError?: boolean;
}

export interface PropertyImage {
  url: string;
  category: 'room' | 'common' | 'dining';
  alt: string;
}

export interface Amenity {
  icon: React.ReactNode;
  label: string;
}