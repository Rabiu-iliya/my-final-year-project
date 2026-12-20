import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import GadoBot from './GadoBot';
import Sidebar from './Sidebar';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { useDirection } from '@/hooks/use-direction';
import Manual from '@/pages/Manual';
import { Routes, Route } from 'react-router-dom';

export default function Layout() {
  useDirection();
  const [gadobotOpen, setGadobotOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex flex-1 min-w-0">
          <Sidebar onOpenGadoBot={() => setGadobotOpen(true)} />
          <main className="min-w-0 flex-1 pb-20">
            <Outlet />
          </main>
        </div>
        <footer className="border-t py-4 text-center text-xs sm:text-sm text-muted-foreground px-3">
          © {new Date().getFullYear()} GadoPro — Islamic Inheritance Distribution
        </footer>
        <GadoBot open={gadobotOpen} onOpenChange={setGadobotOpen} />
      </div>
    </ThemeProvider>
  );
}
