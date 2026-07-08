import {
  Sidebar,
  MobileHeader,
  MobileNav,
  TopBar,
} from "@/components/layout/navigation";

/** Layout principal de la app autenticada */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileHeader />

      <div className="lg:pl-64">
        <TopBar />
        <main className="px-4 py-6 lg:px-8 pb-24 lg:pb-8">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
