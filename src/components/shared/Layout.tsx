// Layout component - Main app shell for authenticated pages
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;
