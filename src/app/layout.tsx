import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'ShipVave Portal',
  description: 'Welcome to ShipVave Portal',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0.5' y1='0' x2='0.5' y2='1'%3E%3Cstop offset='0%25' stop-color='%230052D4'/%3E%3Cstop offset='100%25' stop-color='%2365C7F7'/%3E%3C/linearGradient%3E%3ClinearGradient id='b' x1='0.5' y1='0' x2='0.5' y2='1'%3E%3Cstop offset='0%25' stop-color='%23E0E0E0'/%3E%3Cstop offset='100%25' stop-color='%23BDBDBD'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23a)' d='M86.6,50c0,20.2-16.4,36.6-36.6,36.6S3.4,70.2,3.4,50S19.8,13.4,50,13.4c12.2,0,23.1,6,29.9,15.2l-9.4,5.4c-4.8-6.3-12.4-10.4-20.5-10.4c-14.3,0-25.9,11.6-25.9,25.9s11.6,25.9,25.9,25.9c14.3,0,25.9-11.6,25.9-25.9H50l18.3-21.1L86.6,50z'/%3E%3Cpath fill='url(%23b)' d='M50,29.3l12.5,29.1L50,67.7V29.3z'/%3E%3Cpath fill='white' d='M50,29.3L37.5,58.4L50,67.7V29.3z'/%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Source+Code+Pro:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
