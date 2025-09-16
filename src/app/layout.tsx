import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PageHeader } from '@/components/page-header';

export const metadata: Metadata = {
  title: 'Thai Form Prototype',
  description: 'Prototype for Thai government forms',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div className="min-h-screen bg-background">
          <main className="container mx-auto p-4 md:p-8">
            <PageHeader />
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
