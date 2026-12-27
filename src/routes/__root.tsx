import {
  createRootRouteWithContext,
  Outlet,
  HeadContent,
} from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';

const RootLayout = () => (
  <>
    <div className="flex flex-col min-h-screen">
      <HeadContent />
      <Header />
      <main className="flex-1 py-10 px-5 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
      <Footer />
      <Toaster />
    </div>
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  { component: RootLayout },
);
