import { useAtomValue, useSetAtom } from "jotai";
import { Switch, useLocation } from "wouter";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/custom/navigation/Sidebar";
import { AUTHROUTES } from "@/constant";
import { Routes } from "@/Routers";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "./contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";
import { Plus } from "lucide-react";
import { Button } from "./components/ui/button";
import { FormDialogContainer } from "./components/custom/forms/FormDialogContainer";
import { newFolderDialogOpen, selectedFolderAtom } from "./store";
import { FolderProvider } from "./contexts/FolderContext";
import { Separator } from "./components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "./components/ui/breadcrumb";

export default function App() {
  const setFolderOpen = useSetAtom(newFolderDialogOpen);
  const selectedFolder = useAtomValue(selectedFolderAtom);
  const [location, navigate] = useLocation();
  const isAuthRoute = AUTHROUTES.includes(location);

  return (
    <>
      <Switch>
        <AuthProvider>
          <FolderProvider>
            {isAuthRoute ? (
              <Routes />
            ) : (
              <SidebarProvider
                style={
                  {
                    "--sidebar-width": "350px",
                  } as React.CSSProperties
                }
              >
                <AppSidebar />
                <SidebarInset>
                  <header className="bg-background sticky top-0 flex shrink-0 justify-between items-center gap-2 border-b p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                          orientation="vertical"
                          className="mr-2 data-[orientation=vertical]:h-4"
                        />
                      </div>
                      <Breadcrumb>
                        <BreadcrumbList>
                          <BreadcrumbItem>
                            {selectedFolder ? selectedFolder.name : "Home"}
                          </BreadcrumbItem>
                          <BreadcrumbSeparator />
                        </BreadcrumbList>
                      </Breadcrumb>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-7">
                          <Plus />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            console.log("Folder clicked");
                            setFolderOpen(true);
                          }}
                        >
                          Folder
                          <DropdownMenuShortcut>⌘+F</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => navigate("/note/create")}
                        >
                          Note
                          <DropdownMenuShortcut>⌘+N</DropdownMenuShortcut>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </header>
                  <div className="flex flex-1 flex-col gap-4 p-4">
                    <Routes />
                  </div>
                  <FormDialogContainer />
                </SidebarInset>
              </SidebarProvider>
            )}
            <Toaster />
          </FolderProvider>
        </AuthProvider>
      </Switch>
    </>
  );
}
