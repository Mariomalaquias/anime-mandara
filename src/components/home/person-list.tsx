"use client";

import { Person } from "@/generated/prisma";
import { PersonItem } from "./person-item";
import { useRouter } from "next/navigation"; // 👈 importar router

type Props = {
  personagens: Person[];
};

export const PersonList = ({ personagens }: Props) => {
  const router = useRouter();

  const openPersona = (id: number) => {
    const personShow = personagens.find((item) => item.id === id);
    if (personShow) {
      router.push(`/person/${id}`);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
        {personagens.map((item: Person) => (
          <PersonItem
            key={item.id}
            data={item}
            onClick={() => openPersona(item.id)}
          />
        ))}
      </div>
    </div>
  );
};
