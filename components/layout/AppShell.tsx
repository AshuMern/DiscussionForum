import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { RightSidebar } from "./RightSidebar";
import { MobileNav } from "./MobileNav";

export function AppShell({
  children,
  showRightSidebar = true,
}: {
  children: ReactNode;
  showRightSidebar?: boolean;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar />
        <div className="flex-1 flex gap-5 max-w-[1440px] w-full mx-auto px-4 lg:px-6 py-5 pb-24 lg:pb-8">
          <main className="flex-1 min-w-0 flex flex-col gap-4">{children}</main>
          {showRightSidebar && <RightSidebar />}
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
