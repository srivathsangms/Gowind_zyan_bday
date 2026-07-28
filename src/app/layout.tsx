import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'இனிய பிறந்தநாள் நல்வாழ்த்துகள், ஜனனி! ✨',
  description: 'ஒரு அண்ணனின் மனதில் இருந்து வந்த சிறப்பான பிறந்தநாள் பரிசு.',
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
