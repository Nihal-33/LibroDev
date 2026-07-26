import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import SecurityGuard from '@/components/shared/SecurityGuard';

export const metadata: Metadata = {
  title: 'LibroDev - Master Programming with Interactive Digital Books',
  description: 'Learn, practice, build, and get certified. LibroDev is a premium developer learning platform built with structured digital eBooks, interactive playgrounds, and verified achievements.',
  keywords: ['learn programming', 'coding ebooks', 'interactive code compiler', 'supabase', 'next.js coding challenges', 'developer certification'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-text font-body antialiased">
        <ThemeProvider>
          <SecurityGuard />
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
