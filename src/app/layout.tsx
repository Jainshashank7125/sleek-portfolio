import ChatBubble from '@/components/common/ChatBubble';
import HideOnHome from '@/components/common/HideOnHome';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import { Toaster } from '@/components/ui/sonner';
import { generateMetadata as getMetadata, siteConfig } from '@/config/Meta';
import { SmoothScroll } from '@/lib/lenis';
import { ViewTransitions } from 'next-view-transitions';
import { Inter_Tight, JetBrains_Mono, Syne } from 'next/font/google';

import './globals.css';

const syne = Syne({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-syne', display: 'swap' });
const interTight = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter-tight', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono', display: 'swap' });

export const metadata = getMetadata('/');

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.author.name,
  url: siteConfig.url,
  jobTitle: 'Full Stack Engineer',
  sameAs: [
    `https://github.com/${siteConfig.author.github}`,
    `https://linkedin.com/in/${siteConfig.author.linkedin}`,
    `https://x.com/${siteConfig.author.twitter.replace('@', '')}`,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning className={`${syne.variable} ${interTight.variable} ${jetbrainsMono.variable}`}>
        {/* Apply a valid saved choice before paint; light remains the default. */}
        <head>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){var t='light';try{var s=localStorage.getItem('theme');if(s==='dark'||s==='light')t=s;}catch(e){}document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.dataset.theme=t;})();`,
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
        </head>
        <body className={`font-hanken-grotesk antialiased`}>
          <a
            href="#main-content"
            className="focus:border-border focus:bg-background focus:text-foreground sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <SmoothScroll>
            <HideOnHome>
              <Navbar />
            </HideOnHome>
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <HideOnHome>
              <Footer />
            </HideOnHome>
            <ChatBubble />
            <Toaster />
          </SmoothScroll>
        </body>
      </html>
    </ViewTransitions>
  );
}
