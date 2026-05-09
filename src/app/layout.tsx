import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'Royal Marriage Lawn | Premium Wedding Venue',
  description: 'A luxury marriage lawn and wedding venue experience with elegant spaces, curated services, and unforgettable celebrations.',
  keywords: ['wedding venue', 'marriage lawn', 'wedding lawn', 'event venue', 'premium wedding'],
  authors: [{ name: 'Royal Marriage Lawn' }],
  openGraph: {
    title: 'Royal Marriage Lawn | Premium Wedding Venue',
    description: 'Luxury wedding lawn frontend built with Next.js and Tailwind CSS.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
