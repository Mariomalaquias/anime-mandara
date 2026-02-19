import CharacterForm from "@/components/character-form";
import { getCharacter } from "@/app/actions/character";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ id: string }>
}

export default async function EditPage(props: Props) {
    const params = await props.params;
    const id = parseInt(params.id);

    if (isNaN(id)) return notFound();

    const character = await getCharacter(id);

    if (!character) return notFound();

    return <CharacterForm initialData={character} isEdit={true} />;
}
