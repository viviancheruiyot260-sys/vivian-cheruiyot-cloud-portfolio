import React from 'react';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  icon?: React.ReactNode;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
