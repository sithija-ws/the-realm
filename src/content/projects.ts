import type { ProjectCaseStudy } from '@/types/content';

export const fallbackProjects: ProjectCaseStudy[] = [
  {
    id: 'proj-the-realm',
    title: 'The Realm: Cinematic Portfolio & Secure CMS',
    slug: 'the-realm-portfolio',
    summary: 'A dual-track interactive 3D engineering documentary paired with a secure administrative CMS.',
    description: 'An architectural exploration combining Next.js 15, Three.js WebGL rendering, GSAP camera splines, and Supabase PostgreSQL with strict Row Level Security.',
    category: 'system-architecture',
    coverImageUrl: '/assets/images/projects/the-realm-cover.webp',
    problemStatement: 'Conventional engineering portfolios are either static, generic resume templates or disorienting 3D experiments that alienate recruiters and break accessibility for assistive devices.',
    objectives: 'Engineer an immersive, story-driven 3D experience with an uncompromised semantic 2D fallback, sub-80ms interaction latency, zero bundle pollution between admin and public views, and complete content management without code redeployment.',
    architectureSummary: 'Dual-track rendering pipeline decoupled via Next.js Route Groups. WebGL canvas operates on demand (`frameloop="demand"`), synced to an accessible HTML5 DOM tree via Zustand. Private CMS mutations invalidate edge cache via Next.js Server Actions.',
    techStack: [
      { name: 'Next.js 15', role: 'Full-Stack Framework', justification: 'React Server Components deliver zero-JS semantic content for crawlers, while Server Actions handle secure admin mutations.' },
      { name: 'Three.js & R3F', role: '3D Graphics Engine', justification: 'Declarative scene graph and memory lifecycle integration with React component unmount hooks.' },
      { name: 'GSAP & ScrollTrigger', role: 'Camera Orchestration', justification: 'Jitter-free sub-pixel scrubbed camera spline interpolation outside the React render loop.' },
      { name: 'Supabase PostgreSQL', role: 'Relational Database', justification: 'Row Level Security enforces data privacy at the database engine level, completely hiding drafts from public queries.' },
    ],
    challenges: [
      {
        challenge: 'Mobile GPU throttling and battery drain during prolonged reading sessions.',
        solution: 'Implemented demand-driven rendering (`frameloop="demand"`). The canvas halts rendering at 0 fps when the user is stationary or reading modals, engaging 60/120fps only during active scroll scrub.',
        technicalImpact: 'Reduced idle GPU consumption to near-zero and eliminated thermal throttling on mobile devices.',
      },
      {
        challenge: 'Preventing heavy admin libraries (form validation, data tables) from polluting the public portfolio bundle.',
        solution: 'Partitioned the Next.js app using Route Groups `(public)` and `(admin)`. Next.js outputs separate JavaScript chunks with 0 bytes of CMS code in the public bundle.',
        technicalImpact: 'Kept public initial critical JavaScript under 160 kB gzipped.',
      },
    ],
    securityPractices: [
      'Row Level Security (RLS) on all tables guarantees that unauthenticated queries only return published records.',
      'Disabled public user registration; admin account provisioned exclusively via CLI/seed script.',
      'Next.js Edge Middleware route guard prevents unauthorized visits to /admin/*',
      'Every Server Action independently validates user session and is_admin(auth.uid()) before executing mutations.',
      'Zero exposure of SUPABASE_SERVICE_ROLE_KEY to client-side bundles.',
    ],
    testingStrategy: [
      {
        type: 'unit',
        description: 'Automated type checking with strict TypeScript (strictNullChecks, noImplicitAny).',
        tools: ['tsc', 'vitest'],
      },
      {
        type: 'integration',
        description: 'PostgreSQL RLS policy validation asserting 0 draft rows returned to anonymous clients.',
        tools: ['Supabase CLI', 'pgTAP'],
      },
      {
        type: 'e2e',
        description: 'Lighthouse audits for accessibility (target 100) and performance (target >95 desktop).',
        tools: ['Lighthouse CI', 'Axe-core'],
      },
    ],
    performanceMetrics: [
      { metric: 'Initial Critical JS', value: '< 160 kB', context: 'Gzipped payload on initial visitor page load' },
      { metric: 'Largest Contentful Paint', value: '< 1.6 s', context: 'SSR/SSG hero render before WebGL loads' },
      { metric: 'Draw Calls', value: '< 35', context: 'Active 3D scene through geometry instancing' },
    ],
    lessonsLearned: [
      'Separation of concerns between 3D camera motion and DOM layout is paramount; never tie continuous Three.js camera updates directly to React component state.',
      'Progressive enhancement ensures that even if WebGL crashes or context is lost, the visitor receives a high-quality 2D document experience without interruption.',
    ],
    futureRoadmap: [
      'Migrate to WebGPU once broader browser and mobile support stabilizes.',
      'Implement multi-language case study internationalization.',
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://therealm.dev',
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: 'proj-distributed-queue',
    title: 'Distributed Asynchronous Task Queue',
    slug: 'distributed-task-queue',
    summary: 'High-throughput, fault-tolerant job orchestration engine with Redis persistence and worker heartbeats.',
    description: 'A distributed system designed to handle asynchronous task dispatching, priority queues, backpressure management, and dead-letter queue recovery.',
    category: 'system-architecture',
    problemStatement: 'Web applications frequently fail under bursty background workloads when long-running jobs are executed synchronously on HTTP thread pools.',
    objectives: 'Design an independent job processing cluster with linear worker scalability, idempotent retry mechanisms, and transparent real-time worker metrics.',
    architectureSummary: 'Producer services push serialized jobs to Redis priority queues. Worker nodes poll jobs using atomic Lua scripts (BRPOPLPUSH), process payloads concurrently, and transmit heartbeats to an orchestration coordinator.',
    techStack: [
      { name: 'TypeScript & Node.js', role: 'Runtime Engine', justification: 'Event-driven asynchronous I/O optimized for network-bound task dispatch.' },
      { name: 'Redis', role: 'Atomic Datastore & Broker', justification: 'In-memory performance with sub-millisecond sorted set operations for priority queueing.' },
      { name: 'Docker', role: 'Containerization', justification: 'Isolated worker node instantiation and reproducible multi-container integration testing.' },
    ],
    challenges: [
      {
        challenge: 'Worker failure during task execution leading to orphaned, unfinished jobs.',
        solution: 'Implemented atomic Redis transfer to an active processing list paired with worker heartbeats. If a heartbeat expires, a supervisor returns the task to the queue.',
        technicalImpact: 'Zero job loss under simulated worker node SIGKILL failure.',
      },
    ],
    securityPractices: [
      'HMAC message authentication on task payloads to prevent unauthorized job injection.',
      'Payload payload validation using runtime schema validators before deserialization.',
    ],
    testingStrategy: [
      {
        type: 'unit',
        description: 'Queue priority sorting and serialization tests.',
        tools: ['Jest'],
      },
      {
        type: 'integration',
        description: 'Concurrency stress test simulating 10,000 tasks dispatched to 8 worker nodes.',
        tools: ['k6', 'Docker Compose'],
      },
    ],
    performanceMetrics: [
      { metric: 'Throughput', value: '12,500 jobs/sec', context: 'Peak dispatch rate on 4-node cluster' },
      { metric: 'Task Latency', value: '< 4 ms', context: 'Median queue-to-worker dispatch time' },
    ],
    lessonsLearned: [
      'Distributed systems require idempotency by design; network partitions will inevitably lead to at-least-once message delivery.',
    ],
    futureRoadmap: [
      'Implement distributed tracing using OpenTelemetry.',
      'Support dynamic auto-scaling of worker containers based on queue depth.',
    ],
    githubUrl: 'https://github.com',
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 2,
  },
];
