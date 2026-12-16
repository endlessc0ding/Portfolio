import { ContactsPage } from "@/pages/ContactsPage/ContactsPage";
import { MainPage } from "@/pages/MainPage/MainPage";
import { NotFoundPage } from "@/pages/NotFoundPage/NotFoundPage";
import { ProjectsPage } from "@/pages/ProjectsPage/ProjectsPage";
import { ServicesPage } from "@/pages/ServicesPage/ServicesPage";

export const routesConfig = [
  { name: "Home", path: "/", element: <MainPage /> },
  { name: "Projects", path: "/projects", element: <ProjectsPage /> },
  { name: "Services", path: "/services", element: <ServicesPage /> },
  { name: "Contacts", path: "/contacts", element: <ContactsPage /> },
  { name: "NotFound", path: "*", element: <NotFoundPage /> },
];
