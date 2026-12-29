import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import SecurityGuard from '@/components/shared/SecurityGuard';
import VirelithAssistant from '@/components/shared/VirelithAssistant';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const googleVerificationToken =
  process.env.GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://virelith-edu.vercel.app'),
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
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Virelith — Institute of Technology & Learning',
    description:
      'Master HTML, CSS, JavaScript, React 19, Python, Java, C++, Backend Development, and Blockchain with an open Coding Playground and QR-verified certifications.',
    url: 'https://virelith-edu.vercel.app',
    siteName: 'Virelith',
    type: 'website',
  },
  ...(googleVerificationToken
    ? {
        verification: {
          google: googleVerificationToken,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth overflow-x-clip" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/virelith-logo.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-text font-body antialiased overflow-x-clip">
        <ThemeProvider>
          <SecurityGuard />
          <Navbar />
          <main className="flex-grow flex flex-col min-w-0">{children}</main>
          <Footer />
          <VirelithAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
