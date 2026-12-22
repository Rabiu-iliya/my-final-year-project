import { Outlet } from 'react-router-dom';
import Header from './Header';
import GadoBot from './GadoBot';
import Sidebar from './Sidebar';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { useDirection } from '@/hooks/use-direction';

export default function Layout() {
  useDirection();
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex flex-1 min-w-0">
          <Sidebar />
          <main className="min-w-0 flex-1 pb-20 min-[900px]:ms-60">
            <Outlet />
          </main>
        </div>
        <footer className="border-t py-4 text-center text-xs sm:text-sm text-muted-foreground px-3">
          © {new Date().getFullYear()} GadoPro — Islamic Inheritance Distribution
        </footer>
        <GadoBot />
      </div>
    </ThemeProvider>
  );
}
