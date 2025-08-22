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
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230052D4'/%3E%3Cstop offset='100%25' stop-color='%2365C7F7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23a)' d='M50,95 C25.2,95 5,74.8 5,50 C5,25.2 25.2,5 50,5 C74.8,5 95,25.2 95,50 C95,65 88.5,78.5 78,87.5 L78,65 C78,51.2 66.8,40 53,40 L40,40 C26.2,40 15,51.2 15,65 L15,87.5 C21.5,78.5 28,65 28,50 C28,37.8 37.8,28 50,28 C62.2,28 72,37.8 72,50 L72,90 C65,93 58,95 50,95 Z'/%3E%3Cpath fill='%23FFFFFF' d='M50 20 L65 70 L35 70 Z'/%3E%3Cpath fill='%23B0C4DE' d='M50 20 L50 70 L65 70 Z'/%3E%3Cpath fill='url(%23a)' d='M20 80 Q 50 70, 80 80 L 80 95 Q 50 85, 20 95 Z'/%3E%3C/svg%3E" />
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
