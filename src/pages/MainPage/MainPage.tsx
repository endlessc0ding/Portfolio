import { Banner } from "@/widgets/Banner/Banner";
import { Skills } from "@/widgets/Skills/Skills";

import { Services } from "@/widgets/Services/Services";
import { Contacts } from "@/widgets/Contacts/Contacts";
import { Projects } from "@/widgets/Projects/Projects";
export const MainPage = () => {
  return (
    <>
      <Banner />
      <Skills />
      <Projects />
      <Services />
      <Contacts />
    </>
  );
};
