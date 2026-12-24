export interface StackGroup {
  readonly name: string;
  readonly tools: readonly string[];
}

/** Every tool the owner has worked with and confirmed, in the order it is shown. */
export const STACK: readonly StackGroup[] = [
  { name: 'languages', tools: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS', 'Sass'] },
  {
    name: 'frontend',
    tools: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'shadcn/ui',
      'Three.js',
      'React Three Fiber',
      'Framer Motion',
      'TanStack Query',
      'Zustand',
      'Redux Toolkit',
      'React Hook Form',
      'Zod',
      'MUI',
      'Vite',
    ],
  },
  { name: 'backend', tools: ['Node.js', 'NestJS', 'Express', 'BullMQ'] },
  {
    name: 'data',
    tools: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'Drizzle',
      'Prisma',
      'Mongoose',
      'Supabase',
      'Firebase',
    ],
  },
  {
    name: 'servers',
    tools: [
      'Docker',
      'Linux',
      'GitHub Actions',
      'Vercel',
      'AWS',
      'Google Cloud',
      'Azure',
      'Turborepo',
    ],
  },
  { name: 'devices', tools: ['ESP32', 'ESPHome', 'PlatformIO'] },
];
