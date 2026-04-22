import type { Metadata } from 'next';
import { Inter, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import PageTransition from '@/components/PageTransition';
import ThemeObserver from '@/components/ThemeObserver';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Innertalk Studio — продуктовый дизайн и разработка',
    template: '%s · Innertalk Studio',
  },
  description:
    'Студия Innertalk. Дизайн, разработка и бренд. Делаем продукты, по которым слышно, что они живые.',
  metadataBase: new URL('https://site.innertalk.ru'),
  openGraph: {
    title: 'Innertalk Studio',
    description: 'Студия полного цикла. Дизайн, разработка, бренд.',
    url: 'https://site.innertalk.ru',
    siteName: 'Innertalk Studio',
    locale: 'ru_RU',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      data-header-theme="light"
      className={`${inter.variable} ${manrope.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">
        <SmoothScroll />
        <ThemeObserver />
        <Header />
        <PageTransition>
          <main className="relative">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
