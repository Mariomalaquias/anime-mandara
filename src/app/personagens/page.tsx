import { getCharacters } from "@/app/actions/character";
import Link from "next/link";
import { Plus, User, Sword, Shield, Heart } from "lucide-react";

export default async function PersonagensPage() {
    const characters = await getCharacters();

    return (
        <div className="min-h-screen bg-background text-foreground p-4 md:p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold uppercase tracking-widest text-primary">
                        Meus Personagens
                    </h1>
                    <div className="flex gap-4">
                        <Link href="/" className="text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors border border-border">
                            Voltar
                        </Link>
                        <Link href="/create" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors">
                            <Plus className="w-5 h-5" /> Novo Personagem
                        </Link>
                    </div>
                </div>

                {characters.length === 0 ? (
                    <div className="text-center py-20 bg-card rounded-2xl border border-border/50">
                        <p className="text-muted-foreground text-lg mb-4">Nenhum personagem encontrado.</p>
                        <Link href="/create" className="text-primary hover:underline font-medium">
                            Crie seu primeiro personagem agora
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {characters.map((char) => (
                            <Link href={`/personagens/${char.id}`} key={char.id} className="group block h-full">
                                <div className="h-full bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg flex flex-col">
                                    <div className="h-48 bg-muted relative overflow-hidden">
                                        {/* Placeholder Image or Real Image if available */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                                        {char.image && char.image !== "default.jpg" ? (
                                            <img
                                                src={char.image}
                                                alt={char.nome}
                                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <User className="w-20 h-20 text-muted-foreground/30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                        )}
                                        <div className="absolute bottom-4 left-4 right-4 z-20">
                                            <h2 className="text-xl font-bold text-white truncate drop-shadow-md">{char.codinome || char.nome}</h2>
                                            <p className="text-xs text-gray-300 uppercase tracking-widest drop-shadow-sm">{char.ocupacao || "Sem ocupação"}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-center text-sm text-muted-foreground">
                                                <span>Nível 1</span> {/* Placeholder for Level if we had it */}
                                                <span className="bg-secondary px-2 py-0.5 rounded text-xs text-foreground uppercase tracking-wider">{char.raca || "Desconhecido"}</span>
                                            </div>

                                            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50 mt-4">
                                                <div className="flex flex-col items-center p-2 bg-secondary/20 rounded">
                                                    <Sword className="w-4 h-4 text-red-500 mb-1" />
                                                    <span className="text-xs font-bold">{char.ataque}</span>
                                                </div>
                                                <div className="flex flex-col items-center p-2 bg-secondary/20 rounded">
                                                    <Shield className="w-4 h-4 text-blue-500 mb-1" />
                                                    <span className="text-xs font-bold">{char.defesa}</span>
                                                </div>
                                                <div className="flex flex-col items-center p-2 bg-secondary/20 rounded">
                                                    <Heart className="w-4 h-4 text-green-500 mb-1" />
                                                    <span className="text-xs font-bold">{char.vida}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-4 pt-4 border-t border-border/30">
                                            <Link href={`/personagens/${char.id}/edit`} className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground text-center py-2 rounded text-xs font-bold uppercase transition-colors z-30 relative block">
                                                Editar
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
