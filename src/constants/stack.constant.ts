export interface StackGroup {
  readonly name: string;
  readonly tools: readonly string[];
}

/** Every tool the owner has worked with and confirmed, in the order it is shown. */
export const STACK: readonly StackGroup[] = [
  { name: 'languages', tools: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS'] },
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
      'Zod',
      'MUI',
      'Vite',
      'Technical SEO',
    ],
  },
  {
    name: 'backend',
    tools: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'BullMQ', 'Payload CMS'],
  },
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
      'S3 storage',
    ],
  },
  {
    name: 'saas',
    tools: [
      'Multi-tenant architecture',
      'PWA',
      'Access control (RBAC)',
      'OAuth login',
      'JWT',
      'Payment gateway integration',
    ],
  },
  {
    name: 'ai',
    tools: ['AI integration', 'AI chatbots', 'AI workflow automation', 'AI agents'],
  },
  {
    name: 'devops',
    tools: [
      'Docker',
      'Linux',
      'Nginx',
      'GitHub Actions',
      'Vercel',
      'AWS',
      'Google Cloud',
      'Azure',
      'Turborepo',
      'PostHog',
    ],
  },
  { name: 'hardware', tools: ['ESP32', 'ESPHome', 'PlatformIO', 'ESP and Arduino boards'] },
];
