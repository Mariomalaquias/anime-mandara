import { PersonList } from "@/components/home/person-list";
import { ButtonLogin } from "@/components/layout/button-login";
import { Header } from "@/components/layout/header";
import { api } from "@/lib/axios";

export default async function Page() {
  const personReq = await api.get("/personagens");
  const person = personReq.data.person ?? [];
  return (
    <div>
      <Header />
      <ButtonLogin />
      <main>
        <PersonList personagens={person} />
      </main>
    </div>
  );
}
