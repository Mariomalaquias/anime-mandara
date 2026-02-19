"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createCharacter(formData: FormData) {
    const rawFormData = {
        nome: formData.get("nome") as string,
        sobrenome: formData.get("sobrenome") as string,
        codinome: formData.get("codinome") as string,
        image: formData.get("image") as string,
        ocupacao: formData.get("ocupacao") as string,
        idade: formData.get("idade") as string,
        altura: formData.get("altura") as string,
        peso: formData.get("peso") as string,
        raca: formData.get("raca") as string,
        sexo: formData.get("sexo") as string,
        habilidadeInfo: formData.get("habilidadeInfo") as string,
        estilo: formData.get("estilo") as string,
        ataque: Number(formData.get("ataque") || 0),
        defesa: Number(formData.get("defesa") || 0),
        vida: Number(formData.get("vida") || 0),
        agilidade: Number(formData.get("agilidade") || 0),
        magia: Number(formData.get("magia") || 0),
        inteligencia: Number(formData.get("inteligencia") || 0),
        personalidade: formData.get("personalidade") as string,
        historia: formData.get("historia") as string,
        vozReference: formData.get("vozReference") as string,
        // JSON fields need to be parsed from stringified JSON if sent as hidden inputs, 
        // or we can handle them differently. For now, let's assume valid JSON strings.
        armas: JSON.parse((formData.get("armas") as string) || "[]"),
        itens: JSON.parse((formData.get("itens") as string) || "[]"),
        tecnicas: JSON.parse((formData.get("tecnicas") as string) || "[]"),
        filiacao: JSON.parse((formData.get("filiacao") as string) || "{}"),
    }

    try {
        const newCharacter = await prisma.person.create({
            data: rawFormData,
        })
        console.log("Created character:", newCharacter)
    } catch (error) {
        console.error("Error creating character:", error)
        throw new Error("Failed to create character")
    }

    revalidatePath("/personagens")
    redirect("/personagens")
}

export async function getCharacters() {
    try {
        const characters = await prisma.person.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        })
        return characters
    } catch (error) {
        console.error("Error fetching characters:", error)
        return []
    }
}

export async function getCharacter(id: number) {
    try {
        const character = await prisma.person.findUnique({
            where: { id }
        })
        return character
    } catch (error) {
        console.error("Error fetching character:", error)
        return null
    }
}

export async function updateCharacter(id: number, formData: FormData) {
    const rawFormData = {
        nome: formData.get("nome") as string,
        sobrenome: formData.get("sobrenome") as string,
        codinome: formData.get("codinome") as string,
        image: formData.get("image") as string,
        ocupacao: formData.get("ocupacao") as string,
        idade: formData.get("idade") as string,
        altura: formData.get("altura") as string,
        peso: formData.get("peso") as string,
        raca: formData.get("raca") as string,
        sexo: formData.get("sexo") as string,
        habilidadeInfo: formData.get("habilidadeInfo") as string,
        estilo: formData.get("estilo") as string,
        ataque: Number(formData.get("ataque") || 0),
        defesa: Number(formData.get("defesa") || 0),
        vida: Number(formData.get("vida") || 0),
        agilidade: Number(formData.get("agilidade") || 0),
        magia: Number(formData.get("magia") || 0),
        inteligencia: Number(formData.get("inteligencia") || 0),
        personalidade: formData.get("personalidade") as string,
        historia: formData.get("historia") as string,
        vozReference: formData.get("vozReference") as string,
        armas: JSON.parse((formData.get("armas") as string) || "[]"),
        itens: JSON.parse((formData.get("itens") as string) || "[]"),
        tecnicas: JSON.parse((formData.get("tecnicas") as string) || "[]"),
        filiacao: JSON.parse((formData.get("filiacao") as string) || "{}"),
    }

    try {
        const updatedCharacter = await prisma.person.update({
            where: { id },
            data: rawFormData,
        })
        console.log("Updated character:", updatedCharacter)
    } catch (error) {
        console.error("Error updating character:", error)
        throw new Error("Failed to update character")
    }

    revalidatePath("/personagens")
    revalidatePath(`/personagens/${id}`)
    redirect(`/personagens/${id}`)
}
