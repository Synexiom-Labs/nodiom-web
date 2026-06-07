import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nodiom — Address any node in your Markdown',
  description:
    'Nodiom is a structured read/write engine for Markdown. Use path-like selectors to read, write, append, and delete any section — without regex or string hacking.',
  openGraph: {
    title: 'Nodiom — Address any node in your Markdown',
    description: 'Structured read/write for Markdown. Built for AI agents.',
    url: 'https://nodiom.md',
    siteName: 'Nodiom',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nodiom — Address any node in your Markdown',
    description: 'Structured read/write for Markdown. Built for AI agents.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}