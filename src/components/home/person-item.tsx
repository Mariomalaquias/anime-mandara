"use client"

import { Person } from "@/generated/prisma"
import Image from "next/image";

type Props = {
    data: Person;
    onClick: () => void;
}

export const PersonItem = ({ data, onClick }: Props) => {
    return (
        <div className="">
            
            <Image 
                src={data.image}
                alt={data.nome}
                width={210}
                height={210}
                className="w-full mb-6 bg-amber-500 rounded-xl border-2 border-gray-900"
            />
            <div onClick={onClick} className="w-full bg-amber-500 rounded-xl border-2 border-gray-900 text-center font-bold cursor-pointer hover:opacity-80">
                {data.nome}
            </div>
        </div>
    )
}