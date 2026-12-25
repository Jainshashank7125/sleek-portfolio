import type { Metadata } from 'next';

import { about } from './About';
import { heroConfig } from './Hero';

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

// Base site configuration
const PRODUCTION_URL = 'https://portfolio.jainshashank.in';

// Use NEXT_PUBLIC_URL only when it points at a real public host, so a
// leftover local value never ends up in share previews, canonicals or the sitemap.
function resolveSiteUrl(value?: string): string {
  if (!value) return PRODUCTION_URL;
  try {
    const { hostname } = new URL(value);
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '0.0.0.0') {
      return PRODUCTION_URL;
    }
    return value.replace(/\/$/, '');
  } catch {
    return PRODUCTION_URL;
  }
}

export const siteConfig = {
  name: heroConfig.name,
  title: `${heroConfig.name} — ${heroConfig.title}`,
  description:
    'Shashank Jain is a full-stack engineer who owns backend systems, cloud infrastructure and complex workflows from design to production, across enterprise SaaS, fintech and healthcare.',
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_URL),
  ogImage: '/meta/opengraph-image.png',
  author: {
    name: about.name,
    twitter: '@Jainshashank7',
    github: 'Jainshashank7125',
    linkedin: 'shashankjain7125',
    email: 'sjainsahajpur7125@gmail.com',
  },
  keywords: [
    'Shashank Jain',
    'full stack engineer',
    'product engineer',
    'healthcare software engineer',
    'revenue cycle management',
    'AI engineer',
    'systems engineer',
    'backend architecture',
    'workflow automation',
    'cloud-native',
    'Java',
    'Spring Boot',
    'Python',
    'FastAPI',
    'React',
    'Next.js',
    'AWS',
    'production reliability',
  ],
};

export const pageMetadata: Record<string, PageMeta> = {
  // Home page
  '/': {
    title: `${heroConfig.name} — Backend, Infrastructure and the Hard Parts`,
    description:
      'Full-stack engineer owning backend architecture, AWS infrastructure, data performance and reliability, with applied AI. Work across enterprise SaaS, fintech and healthcare.',
    keywords: [
      'portfolio',
      'backend engineer',
      'full-stack',
      'cloud infrastructure',
      'distributed systems',
      'multi-tenant SaaS',
      'event-driven architecture',
      'production systems',
    ],
    ogImage: '/meta/hero.png',
    twitterCard: 'summary_large_image',
  },

  // Contact page
  '/contact': {
    title: 'Contact — Start a Conversation',
    description:
      'Contact Shashank Jain about product engineering roles and collaborations across backend, full-stack, cloud, and production systems.',
    keywords: ['contact', 'hire', 'collaboration', 'freelance', 'developer'],
    ogImage: '/meta/contact.png',
    twitterCard: 'summary_large_image',
  },

  // Work Experience page
  '/work-experience': {
    title: 'Experience — Career Timeline',
    description:
      'A career timeline spanning healthcare, AI products, enterprise software, mobile applications, and cloud platforms.',
    keywords: [
      'work experience',
      'career',
      'professional',
      'software developer',
      'employment history',
    ],
    ogImage: '/meta/work.png',
    twitterCard: 'summary_large_image',
  },

  // Projects page
  '/projects': {
    title: 'Case Studies - Systems and Product Work',
    description:
      'Explore healthcare, cloud infrastructure, AI, SaaS, and enterprise systems through high-level engineering case studies.',
    keywords: [
      'projects',
      'portfolio',
      'web development',
      'applications',
      'software',
    ],
    ogImage: '/meta/projects.png',
    twitterCard: 'summary_large_image',
  },

  // Blog page
  '/blog': {
    title: 'Writing - Notes from the Work',
    description:
      'Notes on backend systems, production reliability, databases, application architecture, and product engineering.',
    keywords: [
      'blog',
      'tutorials',
      'programming',
      'web development',
      'technical writing',
    ],
    ogImage: '/meta/blogs.png',
    twitterCard: 'summary_large_image',
  },

  // Resume page
  '/resume': {
    title: 'Résumé — Shashank Jain',
    description: `View ${heroConfig.name}'s résumé covering product engineering, healthcare systems, backend architecture, and cloud infrastructure.`,
    keywords: [
      'resume',
      'cv',
      'professional',
      'skills',
      'qualifications',
      'download',
    ],
    ogImage: '/meta/resume.png',
    twitterCard: 'summary',
  },

  // Gears page
  '/gears': {
    title: 'Tools — Hardware and Software',
    description:
      'The devices, software, and browser extensions behind my day-to-day engineering work.',
    keywords: [
      'setup',
      'tools',
      'devices',
      'software',
      'productivity',
      'development environment',
    ],
    ogImage: '/meta/gears.png',
    twitterCard: 'summary_large_image',
  },

  // Setup page
  '/setup': {
    title: 'Setup Guide — VS Code Configuration',
    description:
      'Complete guide to setting up VS Code with my preferred configuration, extensions, and fonts for optimal development.',
    keywords: [
      'vscode',
      'setup',
      'configuration',
      'extensions',
      'development environment',
      'guide',
    ],
    ogImage: '/meta/setup.png',
    twitterCard: 'summary_large_image',
  },
};

// Helper function to get metadata for a specific page
export function getPageMetadata(pathname: string): PageMeta {
  return pageMetadata[pathname] || pageMetadata['/'];
}

// Helper function to generate complete metadata object for Next.js
export function generateMetadata(pathname: string): Metadata {
  const pageMeta = getPageMetadata(pathname);

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords?.join(', '),
    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    openGraph: {
      type: 'website',
      url: `${siteConfig.url}${pathname}`,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      images: [
        {
          url: pageMeta.ogImage || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },
    twitter: {
      card: pageMeta.twitterCard || 'summary_large_image',
      title: pageMeta.title,
      description: pageMeta.description,
      site: siteConfig.author.twitter,
      creator: siteConfig.author.twitter,
      images: [pageMeta.ogImage || siteConfig.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `${siteConfig.url}${pathname}`,
    },
  };
}
