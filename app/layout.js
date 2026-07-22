// In ./app/layout.js
import { Inter, Fraunces, JetBrains_Mono } from 'next/font/google';

import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Configure Inter as a variable font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: 'variable', // Required when using 'variable' property
});

// Configure Fraunces as a variable font
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: 'variable', // Required when using 'variable' property
});

// Configure JetBrains Mono as a variable font
const jbmono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jbmono',
  weight: 'variable', // Required when using 'variable' property
});

export const metadata = {
  title: 'EVANSHI Solution — Transform Your Tech Career',
  description:
    'Training, internships, and mentorship for engineers, built by people who hire them.',
  metadataBase: new URL('https://evanshi.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'EVANSHI Solution',
    description: 'Training, internships, and mentorship for engineers.',
    siteName: 'EVANSHI Solution',
    images: ['/og-image.jpg'],
  },
};

// Prevents a light/dark flash on load by setting the class before paint.
const noFlashScript = `
(function() {
  try {
    var stored = localStorage.getItem('evanshi-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefersDark;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jbmono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body
        className="antialiased"
        style={{ background: 'var(--bg)', color: 'var(--text)' }}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
