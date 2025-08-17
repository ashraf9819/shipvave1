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
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23F87171'/%3E%3Cstop offset='100%25' stop-color='%238B5CF6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' rx='10' fill='url(%23a)'/%3E%3Cpath fill='%23000' d='M5 60h90v15H5z'/%3E%3Cpath fill='%23000' d='M5 75h90v5H5z'/%3E%3Cpath fill='%23000' d='M10 50h20v10H10z'/%3E%3Crect x='55' y='45' width='15' height='8' fill='%232DD4BF'/%3E%3Crect x='72' y='45' width='15' height='8' fill='%232DD4BF'/%3E%3Crect x='55' y='35' width='15' height='8' fill='%232DD4BF'/%3E%3Crect x='72' y='35' width='15' height='8' fill='%232DD4BF'/%3E%3Crect x='63' y='25' width='15' height='8' fill='%232DD4BF'/%3E%3C/svg%3E" />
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
