/**
 * Project metadata and editable profile slots.
 * Update institution, mentors, recognition, and contact slots as needed.
 */
export interface StoryProfileSlot {
  id: string;
  label: string;
  value: string;
  guidance: string;
  isConfigured?: boolean;
}

export const PROJECT_METADATA = {
  brandName: 'OCULUS',
  tagline: 'Awareness Beyond Sight.',
  subLabel: 'ENGINEERING THE FUTURE OF ACCESSIBILITY',
  prototypeDisclaimer:
    'OCULUS is an evolving engineering prototype intended as a supplementary environmental-awareness aid. It is not a medical device, is not commercially available, and does not replace traditional mobility aids such as a white cane or guide dog.',
};

export const STORY_PLACEHOLDERS: StoryProfileSlot[] = [
  {
    id: 'team',
    label: 'Creators & Team Members',
    value: 'Dhrupad D Nair & Arpit Mishra',
    guidance: 'Project creators driving hardware architecture, embedded sensing, computer vision, and haptic interface design.',
    isConfigured: true,
  },
  {
    id: 'institution',
    label: 'Institution / Laboratory',
    value: '[Academic Institution or Engineering Lab — Editable Placeholder]',
    guidance: 'Specify university, department, or innovation lab supporting prototype research.',
  },
  {
    id: 'mentors',
    label: 'Mentors & Advisors',
    value: '[Faculty Mentors & Accessibility Advisors — Editable Placeholder]',
    guidance: 'Credit technical supervisors and domain advisors guiding user-centred design.',
  },
  {
    id: 'recognition',
    label: 'Competitions & Recognitions',
    value: '[Verified Exhibitions, Showcases & Recognitions — Editable Placeholder]',
    guidance: 'Document confirmed demonstrations, student showcases, or engineering milestones.',
  },
  {
    id: 'contact',
    label: 'Contact Details',
    value: '[Project Email / Repository / Contact Channel — Editable Placeholder]',
    guidance: 'Provide direct communication links for research collaboration and feedback.',
  },
];

export const SOCIAL_PLACEHOLDERS = [
  { id: 'github', label: 'GitHub Repository', handle: '[Repository URL Placeholder]' },
  { id: 'linkedin', label: 'LinkedIn Showcase', handle: '[Project Page Placeholder]' },
  { id: 'youtube', label: 'Demo Reel', handle: '[Video Showcase Placeholder]' },
  { id: 'email', label: 'Research Contact', handle: '[contact@oculus-project.placeholder]' },
];
