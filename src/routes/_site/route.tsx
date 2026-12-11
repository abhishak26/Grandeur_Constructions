import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Footer, WhatsAppButton } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { getChrome } from "@/lib/public.functions";

export const Route = createFileRoute("/_site")({
  loader: () => getChrome(),
  component: SiteLayout,
});

function SiteLayout() {
  const { settings, services } = Route.useLoaderData();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isBlogPage = pathname === "/blog" || pathname.startsWith("/blog/");
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="content" className="flex-1 pb-20 lg:pb-0">
        <Outlet />
      </main>
      <Footer settings={settings} services={services} />
      <WhatsAppButton hidden={isBlogPage} />
    </div>
  );
}
