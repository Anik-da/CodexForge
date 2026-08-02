import './globals.css';
import { Providers } from './providers';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'CodexForge - Enterprise Autonomous AI Engineering Platform',
  description: 'Orchestrate 10 specialized autonomous AI agents to architect, develop, audit, and deploy production-ready software applications.',
  keywords: ['AI', 'Software Engineering', 'Autonomous Coding', 'Multi-Agent Platform', 'Code Evaluation', 'DevOps', 'ChatGPT Codex India'],
  authors: [{ name: 'CodexForge Team' }],
  openGraph: {
    title: 'CodexForge - Enterprise Autonomous AI Engineering Platform',
    description: 'Transform natural language ideas into production-grade software with multi-agent AI fleets and interactive quality telemetry.',
    url: 'https://codex-forge.web.app',
    siteName: 'CodexForge',
    images: [
      {
        url: 'https://codex-forge.web.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CodexForge Autonomous AI Engineering Workspace',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodexForge - Autonomous AI Engineering Platform',
    description: '10 Autonomous AI Agents. 8-Metric Quality Evaluation. Enterprise Governance.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="theme-color" content="#090d16" />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-blue-500/30 selection:text-blue-200`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
