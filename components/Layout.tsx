import Head from 'next/head';
import Link from 'next/link';
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'Simple Food App' }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="A simple food application" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-100">
        <header className="bg-white shadow-sm py-4">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
              Simple Food App
            </Link>
            <nav>
              {/* Navigation items can go here */}
            </nav>
          </div>
        </header>

        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="bg-gray-800 text-white py-4 text-center">
          <div className="container mx-auto px-4">
            &copy; {new Date().getFullYear()} Simple Food App. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
};

export default Layout;