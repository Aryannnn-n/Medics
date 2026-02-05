import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Fonst Setup
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Medics - Doctors Appointment App',
  description: 'Connect with doctors anytime, anywhere',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>{children}</body>
    </html>
  );
}
