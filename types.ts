
// FIX: Import React types to resolve namespace errors.
import type * as React from 'react';

export interface Destination {
  name: string;
  visas: string;
  delivery: string;
  image: string;
}

export interface NewsArticle {
  source: string;
  title: string;
  logo: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Stat {
  value: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface Review {
    name: string;
    initials: string;
    location: string;
    group: string;
    rating: number;
    date: string;
    title: string;
    content: string;
    type: string;
    express?: boolean;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}
