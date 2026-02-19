//feito separado do route para caso queira trocar de banco é só alterar aqui no services 

import { prisma } from "@/lib/prisma";

export const getAllPersona = async () => {
    return await prisma.person.findMany();
}