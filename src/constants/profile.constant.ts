/** The facts on the page. Only true things the owner has confirmed belong here. */
export const PROFILE = {
  name: 'ANONYMOUS',
  /** On a phone the name takes two lines, so its letters stay large. */
  nameOnPhone: ['ANONY', 'MOUS'],
  prompt: 'anonymous@github: ~$',
  role: 'Freelance full-stack developer',
} as const;

export interface ProfileLink {
  readonly id: string;
  readonly lines: readonly string[];
  readonly isReady: boolean;
}

/** The addresses themselves are in README.md, because a picture cannot hold a link. */
export const LINKS: readonly ProfileLink[] = [
  { id: 'linkedin', lines: ['LinkedIn'], isReady: true },
  { id: 'discord', lines: ['Discord'], isReady: true },
  { id: 'email', lines: ['Email'], isReady: true },
  { id: 'portfolio', lines: ['Portfolio:', 'coming soon'], isReady: false },
];

export const PROJECT = {
  name: 'TuneFrames Studioz',
  command: 'open tuneframes-studioz',
  summary:
    'An interactive 3D website for a music, sound and film post-production studio in Chennai.',
  tools: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
  action: 'Visit the website',
} as const;
