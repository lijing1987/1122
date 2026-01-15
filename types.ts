export interface CourseMeta {
  code: string;
  name: string;
  institution: string;
  term: string;
  credits: string;
  hours: string;
  prerequisites: string[];
}

export interface Chapter {
  id: number;
  title: string;
  hours: number;
  content: string[];
  requirements: string;
  focus: string; // Key points/Difficulties
}

export interface Resource {
  type: 'book' | 'web' | 'tool';
  title: string;
  desc?: string;
  url?: string;
}

export interface GradingItem {
  name: string;
  value: number;
  color: string;
  description: string;
}