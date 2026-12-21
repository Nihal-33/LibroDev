import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import SecurityGuard from '@/components/shared/SecurityGuard';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Virelith — Institute of Technology & Learning',
  description:
    'Building Knowledge. Creating Futures. Virelith empowers students with practical technology skills, interactive digital courses, live coding sandboxes, and professional certifications.',
  keywords: [
    'Virelith',
    'Institute of Technology and Learning',
    'interactive digital courses',
    'coding playground',
    'professional certification'
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/virelith-logo.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-text font-body antialiased overflow-x-hidden">
        <ThemeProvider>
          <SecurityGuard />
          <Navbar />
          <main className="flex-grow flex flex-col min-w-0">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
