import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import Footer from '@/components/custom/layout/footer';
import { Navbar } from '@/components/custom/layout/navbar';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Home Doc Dhaka',
    template: '%s | Home Doc Dhaka',
  },
  // title: 'Home Doc Dhaka',
  description: 'Your trusted healthcare service at your doorstep',
  twitter: {
    card: 'summary_large_image',
    title: 'Home Doc Dhaka',
    description: 'Your trusted healthcare service at your doorstep',
  },

  metadataBase: new URL('https://home-doc-mvp.vercel.app/'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Home Doc Dhaka',
    title: 'Home Doc Dhaka',
    description: 'Your trusted healthcare service at your doorstep',
    // images: [
    //   {
    //     url: "",
    //     width: 1200,
    //     height: 630,
    //     alt: 'Home Doc Dhaka',
    //   },
    // ],
  },
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <div className="">{children}</div>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
