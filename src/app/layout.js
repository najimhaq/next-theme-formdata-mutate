import './globals.css';
import { Geist, Geist_Mono } from 'next/font/google';
import EmptyState from '@/shared/EmptyState';
import { getposts } from '@/app/api/api';
import { PropsProvider } from '@/context/PropsContext';
import ToastProvider from './components/providers/ToastProvider';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import { NextThemeProvider } from './components/providers/NextThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Tasks',
  description: 'Users Data',
};

export default async function RootLayout({ children }) {
  const posts = await getposts();

  if (!Array.isArray(posts)) {
    throw new Error('Invalid posts response format');
  }

  if (posts.length === 0) {
    return (
      <html lang='en' suppressHydrationWarning>
        <body>
          <section className='bg-gray-50 px-4 py-40'>
            <EmptyState
              title='No Data Found'
              message='There is nothing to show right now.'
            />
          </section>
        </body>
      </html>
    );
  }

  return (
    <html
      lang='en'
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className='min-h-screen flex flex-col bg-background text-foreground'>
        <NextThemeProvider>
          <PropsProvider initialData={posts}>
            <Navbar />
            <main className='flex-1'>{children}</main>
            <Footer />
            <ToastProvider />
          </PropsProvider>
        </NextThemeProvider>
      </body>
    </html>
  );
}
