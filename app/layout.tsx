import type { Metadata } from 'next';
import { Header, Footer } from './components';
import './globals.css';

export const metadata: Metadata = {
  title: 'Regina Pacisinstituut Hove - Secondary Education',
  description: 'Official website of Regina Pacisinstituut in Hove. Excellence in secondary education with comprehensive programs and holistic student development.',
  keywords: 'secondary school, education, Hove, Belgium, ASO',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gray-50">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
