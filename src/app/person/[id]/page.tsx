import { Persona } from "@/components/layout/persona";
import { Person } from "@/generated/prisma";

// 👇 Tipagem do Next para parâmetros de rota
type Props = {
  params: {
    id: string;
  };
};

export default async function PersonPage({ params }: Props) {
  const id = Number(params.id);

  const person = await prisma.person.findUnique({ where: { id } });

  return (
    <div>
      <Persona key={person.id} data={person} />
    </div>
  );
}
