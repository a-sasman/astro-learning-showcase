import type { IconName } from './icons';

export type ShowcaseTab = {
  id: string;
  label: string;
  description: string;
  icon: IconName;
};

export const showcaseTabs: ShowcaseTab[] = [
  {
    id: 'layouts',
    label: 'Layouts',
    description: 'Editorial course structures, typography, spacing, and image-led learning sections.',
    icon: 'layoutDashboard'
  },
  {
    id: 'display-interactions',
    label: 'Display Interactions',
    description: 'Visual reveal patterns for storytelling, exploration, progressive detail, and guided browsing.',
    icon: 'mousePointerClick'
  },
  {
    id: 'quiz-challenge',
    label: 'Quiz / Challenge',
    description: 'Assessment-style interactions that feel calm, modern, and coaching-led.',
    icon: 'circleHelp'
  },
  {
    id: 'branching-scenarios',
    label: 'Branching & Scenarios',
    description: 'Decision-rich layouts for conversation practice, branching, and consequence-led learning.',
    icon: 'gitBranch'
  },
  {
    id: 'video-audio',
    label: 'Video & Audio',
    description: 'Premium media lesson surfaces for video, narration, transcript, and interactive media concepts.',
    icon: 'squarePlay'
  }
];
