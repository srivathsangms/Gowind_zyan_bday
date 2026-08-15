import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Happy Birthday Zayn! 🤍✨ — From zara_.lovezz',
  description: 'A heartfelt birthday tribute for Zayn (Muzammil) from fans Visali & Nithya, Madurai. 🤍🫶🏻',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta" className="dark">
      <body className="antialiased selection:bg-purple-500/30 selection:text-amber-300">
        {children}
      </body>
    </html>
  );
}
