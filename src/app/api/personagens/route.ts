import { getAllPersona } from "@/services/personagem";
import { NextResponse } from "next/server";

export async function GET() {
    let person = await getAllPersona();

    person = person.map(person => ({
        ...person,
        image:`${process.env.NEXT_PUBLIC_BASE_URL}/personagens/${person.image}`,
        image2:`${process.env.NEXT_PUBLIC_BASE_URL}/personagens/${person.image2}`
    }))

    return NextResponse.json({person})
}