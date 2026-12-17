import { ContactsPage } from "@/pages/ContactsPage/ContactsPage";
import { MainPage } from "@/pages/MainPage/MainPage";
import { NotFoundPage } from "@/pages/NotFoundPage/NotFoundPage";
import { ProjectsPage } from "@/pages/ProjectsPage/ProjectsPage";
import { ServicesPage } from "@/pages/ServicesPage/ServicesPage";
import type { ReactNode } from "react";

export type RoutePaths = "/" | "/projects" | "/services" | "/contacts" | "*";
interface RouteItem {
  name: string;
  path: RoutePaths;
  element: ReactNode;
}
export const routesConfig: RouteItem[] = [
  { name: "Home", path: "/", element: <MainPage /> },
  { name: "Projects", path: "/projects", element: <ProjectsPage /> },
  { name: "Services", path: "/services", element: <ServicesPage /> },
  { name: "Contacts", path: "/contacts", element: <ContactsPage /> },
  { name: "NotFound", path: "*", element: <NotFoundPage /> },
];
