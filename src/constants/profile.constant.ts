/** The facts on the page. Only true things the owner has confirmed belong here. */
export const PROFILE = {
  name: 'ANONYMOUS',
  /** On a phone the name takes two lines, so its letters stay large. */
  nameOnPhone: ['ANONY', 'MOUS'],
  prompt: 'anonymous@github: ~$',
  role: 'Freelance full-stack developer',
} as const;

export interface ProfileLink {
  /** The end of the picture's file name. */
  readonly id: string;
  /** On a phone each part takes its own line. */
  readonly lines: readonly string[];
  readonly url: string;
}

export const LINKS: readonly ProfileLink[] = [
  {
    id: 'linkedin',
    lines: ['LinkedIn'],
    url: 'https://www.linkedin.com/in/kishorekumar02/',
  },
  {
    id: 'discord',
    lines: ['Discord'],
    url: 'https://discord.com/users/763041649236246598',
  },
  { id: 'email', lines: ['Email'], url: 'mailto:kishorerajendran2003@gmail.com' },
  {
    id: 'portfolio',
    lines: ['Portfolio:', 'coming soon'],
    url: 'https://kishore-dev-lime.vercel.app/',
  },
];

/** The project is named without a link, because the owner wants it that way. */
export const PROJECT = {
  name: 'TuneFrames Studioz',
  command: 'open tuneframes-studioz',
  summary:
    'An interactive 3D website for a music, sound and film post-production studio in Chennai.',
  tools: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
} as const;
