// Content for the home page redesign. Edit copy here.

export interface Project {
  id: string;
  size: string;
  kicker: string;
  title: string;
  blurb: string;
  big?: string;
  body: string;
  points: string[];
  stack: string[];
  link?: string;
  linkText?: string;
}

export interface Job {
  co: string;
  role: string;
  when: string;
  where: string;
  points: string[];
}

export const EMAIL = 'sjainsahajpur7125@gmail.com';

export const projects: Project[] = [
  {
    id: 'ingest',
    size: 'w4 tall feature',
    kicker: 'Performance engineering',
    title: 'A 19-minute document job, now 85 seconds',
    blurb:
      'Redesigned a large document-processing pipeline so it inspects first and only does the expensive work where it adds information.',
    big: '19 min → 85 s',
    body: 'Large mixed PDFs (text, scans and both) were rendered page by page whether they needed it or not. I redesigned the path to inspect each page, extract text directly where it exists and OCR only where it pays, behind one output contract. Built at Nodaris for healthcare documents.',
    points: [
      'A 14,400-page workflow went from about 19 minutes to about 85 seconds.',
      'Removed about 5.5 GB of page-rendering memory.',
      'Stage-level progress lets Celery workers resume from a known boundary instead of restarting.',
    ],
    stack: ['Python', 'PyMuPDF', 'Celery', 'S3', 'PostgreSQL'],
    link: '/projects/healthcare-document-ingestion',
  },
  {
    id: 'tenant',
    size: 'w2',
    kicker: 'Backend architecture',
    title: 'Multi-tenant API platform',
    blurb:
      'Schema-isolated Postgres multi-tenancy, with permissions and data-access patterns per tenant.',
    body: 'Multi-tenant enterprise services with schema-isolated PostgreSQL, permissions and data-access patterns, plus asynchronous aggregation across external sources. Built at Hexaview.',
    points: [
      'Tenant-isolated PostgreSQL schemas with permissions and data-access patterns.',
      '65% lower API latency from query tuning and Redis caching.',
      'Async aggregation for 50+ tenants and 50K+ records a day at 99.9% uptime, with 60% fewer redundant calls.',
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    link: '/projects/analytics-aggregation-platform',
  },
  {
    id: 'infra',
    size: 'w2',
    kicker: 'Cloud infrastructure',
    title: 'AWS infrastructure as code',
    blurb:
      'App and worker workloads on ECS, provisioned with Terraform and shipped through CI/CD with migrations.',
    body: 'I own the infrastructure my services run on: repeatable environments, deployment pipelines and the database migrations that ship with each change. Currently at Nodaris.',
    points: [
      'AWS ECS, RDS PostgreSQL, S3, Lambda and SQS.',
      'Terraform for repeatable environments.',
      'GitHub Actions pipelines with migrations and per-PR databases.',
    ],
    stack: ['AWS', 'Terraform', 'GitHub Actions', 'Docker'],
    link: '/projects/cloud-infrastructure',
  },
  {
    id: 'events',
    size: 'w2',
    kicker: 'Reliability',
    title: 'A webhook pipeline that loses zero events',
    blurb:
      'Idempotency keys, queues, retries and dead-letter handling for bursty, duplicated traffic.',
    body: 'An event pipeline that acknowledges fast, buffers in a queue, dedupes with idempotency keys and quarantines poison messages, turning at-least-once delivery into exactly-once effects. It backed an AI support system at Quido handling 10K+ tickets a month with 70% less manual work.',
    points: [
      'Idempotent webhook handling on Lambda and SQS.',
      'Retries and dead-letter processing.',
      '10K+ tickets a month, 70% less manual intervention.',
    ],
    stack: ['FastAPI', 'Lambda', 'SQS', 'Redis', 'Terraform'],
    link: '/projects/ai-ticket-automation',
  },
  {
    id: 'jobs',
    size: 'w2',
    kicker: 'Async systems',
    title: 'Multi-stage job pipeline',
    blurb:
      'Uploads to queued jobs to routing to external status APIs, with a UI on top.',
    body: 'A multi-stage pipeline where uploads become tracked work: Celery jobs, a routing step, a web UI and external status APIs, all observable and recoverable. Built at Nodaris for claim-status work.',
    points: [
      'Uploads feed queued Celery jobs.',
      'A routing step decides where each item goes.',
      'External status APIs and a web UI close the loop.',
    ],
    stack: ['Python', 'Celery', 'React', 'PostgreSQL', 'AWS ECS'],
    link: '/projects/healthcare-claims-automation',
  },
  {
    id: 'rules',
    size: 'w2',
    kicker: 'Complex business logic',
    title: 'Rules engine you can change without a deploy',
    blurb:
      '300+ auditable rules across 15+ organisations, with decision logic separated from the API.',
    body: 'A runtime-configurable rules engine with tenant-isolated execution and feature flags, so rules change without redeploying. Used at Quido for provider credentialing across health plans.',
    points: [
      '300+ auditable rules.',
      '15+ client organisations.',
      'Decision logic separated from API orchestration.',
    ],
    stack: ['Java', 'Drools', 'Spring Boot', 'PostgreSQL'],
    link: '/projects/drools-credentialing-engine',
  },
  {
    id: 'agents',
    size: 'w3',
    kicker: 'Applied AI',
    title: 'Agents that operate software with no API',
    blurb:
      'Screenshot-driven LLM agents on Windows VMs that run checks and write results back.',
    body: 'LLM agent workflows that operate web portals through screenshot-driven automation on Windows VMs and RDP, then write results back into the workflow. Built at Nodaris.',
    points: [
      'Agents act through VM and RDP interfaces where no API exists.',
      'Studied environment-dependent throughput and concurrent execution.',
      'Results are written back into the operational workflow.',
    ],
    stack: ['LLM agents', 'Python', 'Windows VMs', 'RDP'],
  },
  {
    id: 'claude',
    size: 'w3',
    kicker: 'Applied AI',
    title: 'Production Claude agent platform',
    blurb:
      'Claude SDK agents with conversation memory, Langfuse evaluations and per-PR databases in CI.',
    body: 'An Anthropic Claude SDK agent application run like any other production service: memory, evaluations and CI. Built at Quido.',
    points: [
      'Conversation memory across sessions.',
      'Langfuse evaluations to catch regressions.',
      'Ephemeral PostgreSQL databases per pull request in CI.',
    ],
    stack: ['Claude SDK', 'Langfuse', 'Python', 'PostgreSQL'],
    link: '/blog/per-pr-ephemeral-databases',
    linkText: 'Read the write-up',
  },
];

export const jobs: Job[] = [
  {
    co: 'Nodaris',
    role: 'Development Engineer',
    when: 'Aug 2026 – present',
    where: 'Healthcare AI startup, remote',
    points: [
      'Own backend services and AWS infrastructure (ECS, RDS, S3) with Terraform, CI/CD and migrations.',
      'Cut a 14,400-page document workflow from ~19 minutes to ~85 seconds and removed ~5.5 GB of memory.',
      'Built a multi-stage async job pipeline, from uploads through Celery jobs to external status APIs.',
      'Built LLM agent workflows that operate portals on Windows VMs, with write-back.',
    ],
  },
  {
    co: 'Quido Fintech',
    role: 'Software Development Engineer',
    when: 'Nov 2025 – Aug 2026',
    where: 'Fintech and healthcare products',
    points: [
      'Secure REST APIs and AI platforms in Python/FastAPI, Java and PostgreSQL.',
      'Idempotent event pipelines for support workflows handling 10K+ requests a month, with 70% less manual work.',
      'A runtime-configurable Drools rules engine with 300+ auditable rules.',
      'A production Claude SDK agent system with memory, Langfuse evals and ephemeral Postgres CI.',
    ],
  },
  {
    co: 'Hexaview Technologies',
    role: 'Senior Application Engineer',
    when: 'Sep 2022 – Jan 2026',
    where: 'Enterprise software, 10+ clients',
    points: [
      'Led full-stack delivery of 5+ enterprise products on Spring Boot, TypeScript and React.',
      'Designed schema-isolated PostgreSQL multi-tenancy, permissions and data-access patterns.',
      'Cut API latency 65% with query tuning and Redis; built reliable Lambda/SQS event processing.',
      'Owned delivery and production debugging for 10+ clients; Top Performer Award.',
    ],
  },
];

export const tools = [
  'Java', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'AWS ECS', 'Lambda', 'SQS', 'RDS',
  'Terraform', 'Docker', 'GitHub Actions', 'Celery', 'TypeScript', 'React', 'Claude SDK', 'Langfuse', 'Flutter',
];

export const consoleSteps = [
  { b: 'Run tests on a fresh Postgres per PR', s: 'Migrate, seed, test, tear down' },
  { b: 'Plan infrastructure changes', s: 'terraform plan · no drift' },
  { b: 'Apply database migrations', s: 'Backward compatible, safe to retry' },
  { b: 'Roll out to ECS', s: 'New tasks healthy before old ones drain' },
  { b: 'Watch the signals', s: 'Latency, errors and queue depth steady' },
];

export const consoleLogs = [
  'queued · commit a1f3c9',
  'tests passed · db torn down',
  'plan: 2 to change, 0 to destroy',
  'migration 0042 applied',
  '2 of 2 tasks healthy',
  'rollout complete · alarms quiet',
];

export const owns = [
  { h: 'Backend architecture', p: 'REST APIs, auth and RBAC, multi-tenant data models and business rules, in Java/Spring Boot and Python/FastAPI.' },
  { h: 'Cloud infrastructure', p: 'AWS ECS, Lambda, SQS, RDS and S3, provisioned with Terraform and shipped through CI/CD with migrations.' },
  { h: 'Data and performance', p: 'Schema design, indexing and query tuning, caching with Redis, and removing work instead of speeding it up.' },
  { h: 'Reliability', p: "Async pipelines that are idempotent, observable and resumable, plus the production debugging when they aren't." },
  { h: 'Applied AI', p: 'LLM agents with the Claude SDK and OpenAI, evaluated with Langfuse, built like any other production service.' },
];
