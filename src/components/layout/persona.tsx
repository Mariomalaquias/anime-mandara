import { Person } from "@/generated/prisma";
import Image from "next/image";
import { Button } from "../ui/button";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { Header } from "./header";

type Props = {
  data: Person;
};
export const Persona = ({ data }: Props) => {
  return (
    <div className="left-0 top-0 right-0 bottom-0 flex justify-center bg-black">
      <Button variant="secondary" size="icon" className="size-8 m-8 ">
        <Link href="/">
          <ChevronLeftIcon />
        </Link>
      </Button>
      <div>
        <Header />
        <Image
          src={
            data.image2 &&
            typeof data.image2 === "string" &&
            data.image2.trim() !== ""
              ? data.image2.startsWith("http")
                ? data.image2
                : data.image2.startsWith("/")
                ? data.image2
                : `/personagens/${data.image2}`
              : "/logo_mandara.png"
          }
          alt={data.nome}
          width={510}
          height={510}
          className=""
        />
        <p className="text-white">Nome: {data.nome}</p>
        <p className="text-white">Idade: {data.idade}</p>
        <p className="text-white">{data.peso}</p>
        <p className="text-white">{data.raca}</p>
        <p className="text-white">{data.sexo}</p>
        <p className="text-white">{data.habilidade}</p>
      </div>
    </div>
  );
};
