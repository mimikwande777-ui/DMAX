import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DMAX Construction | General Contractor San Dimas',
  description: 'Premier general contractor in San Dimas, CA specializing in ADUs, full home remodels, and luxury renovations.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.className}>
      <body suppressHydrationWarning className="antialiased text-neutral-100 bg-neutral-950">
        {children}
      </body>
    </html>
  );
}
