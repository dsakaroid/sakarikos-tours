import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  variable: '--font-heading',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sakarikos-tours.com'),
  title: {
    default: 'Sakarikos Tours | Premier Transfer & Transportation in Athens, Greece',
    template: '%s | Sakarikos Tours',
  },
  description:
    'Professional private transfers, airport pickups, sports team logistics & luxury transportation across Greece. Trusted by AEK BC, Lavrio BC & BCL Final Four.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${poppins.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
