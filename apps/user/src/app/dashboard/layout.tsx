import { NavigationBar } from "../_components/sidebar/sidebar.ui";
import { Separator, SidebarInset, SidebarProvider, SidebarTrigger } from "@athlon/ui";
import { DynamicBreadcrumb } from "../_components/breadcrumb/dynamic.crumb";
import { navigationItems } from "../lib/nav-routes";
import { api } from "../../trpc/server.trpc";
import { NavigationWrapper } from "../_components/sidebar/sidebar.wrapper";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // api call to fetch user details
  const userDetails = await api.user.fetchUser();

  const safeUser = userDetails.data || null;

  return (
    <div className="h-screen w-screen">
      <SidebarProvider>
       <NavigationWrapper user={safeUser} />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4"
              />
              <DynamicBreadcrumb />
            </div>
          </header>
           <Separator className="" />
          <div className="flex-grow h-full w-full max-w-full">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
