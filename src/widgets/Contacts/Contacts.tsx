import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Contacts.module.scss";
import { AppInput } from "@/shared/ui/AppInput/AppInput";
import { AppButton } from "@/shared/ui/AppButton/AppButton";

interface ContactsProps {
  classNames?: string;
}

export const Contacts = ({ classNames }: ContactsProps) => {
  return (
    <section className={[s.contacts, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={"Contacts"} />
      <form action="">
        <AppInput />
        <AppInput />
        <AppInput />
        <AppButton classNames={s.btn} type="submit">
          {"Send"}
        </AppButton>
      </form>
    </section>
  );
};
