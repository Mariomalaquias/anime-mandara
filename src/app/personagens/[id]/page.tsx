import { getCharacter } from "@/app/actions/character";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    Sword,
    Shield,
    Heart,
    Zap,
    Sparkles,
    Brain,
    User,
    Ruler,
    Weight,
    Calendar,
    Activity,
    Dna,
    Briefcase,
    Users,
    Mic,
    ScrollText,
    ArrowLeft,
} from "lucide-react";

function Progress({ value, max, colorClass }: { value: number; max: number; colorClass: string }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    return (
        <div className="h-3 w-full overflow-hidden rounded-full bg-secondary/50 border border-border/50">
            <div
                className={`h-full ${colorClass} transition-all duration-500 ease-out`}
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

function AttributeRow({
    icon: Icon,
    label,
    value,
    max = 100,
    color,
}: {
    icon: any;
    label: string;
    value: number;
    max?: number;
    color: string;
}) {
    return (
        <div className="flex items-center gap-3 py-1">
            <div className={`p-2 rounded-lg bg-background/50 border border-border/50 ${color.replace("bg-", "text-")}`}>
                <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-muted-foreground">{label}</span>
                    <span className="font-bold">{value}</span>
                </div>
                <Progress value={value} max={max} colorClass={color} />
            </div>
        </div>
    );
}

interface Props {
    params: Promise<{ id: string }>
}

export default async function CharacterPage(props: Props) {
    const params = await props.params;
    const id = parseInt(params.id);
    if (isNaN(id)) return notFound();

    const character = await getCharacter(id);
    if (!character) return notFound();

    const attributes = [
        { label: "Ataque", value: character.ataque, icon: Sword, color: "bg-red-500" },
        { label: "Defesa", value: character.defesa, icon: Shield, color: "bg-blue-500" },
        { label: "Vida", value: character.vida, icon: Heart, color: "bg-green-500" },
        { label: "Agilidade", value: character.agilidade, icon: Zap, color: "bg-yellow-500" },
        { label: "Magia", value: character.magia, icon: Sparkles, color: "bg-purple-500" },
        { label: "Inteligência", value: character.inteligencia, icon: Brain, color: "bg-cyan-500" },
    ];

    const totalAttributes = attributes.reduce((acc, curr) => acc + curr.value, 0);

    // Parse JSON fields safely
    const weapons = Array.isArray(character.armas) ? character.armas : [];
    const techniques = Array.isArray(character.tecnicas) ? character.tecnicas : [];
    const filiacao = typeof character.filiacao === 'object' ? character.filiacao : {};

    return (
        <div className="min-h-screen bg-background text-foreground p-4 md:p-8 font-sans selection:bg-primary/20">
            <div className="max-w-5xl mx-auto space-y-8">

                <Link href="/personagens" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Voltar para lista
                </Link>

                {/* Header */}
                <header className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 p-8 text-center shadow-lg border border-orange-500/30">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <h1 className="relative z-10 text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-md uppercase">
                        {character.codinome || character.nome}
                    </h1>
                    <p className="relative z-10 text-orange-100 font-medium tracking-widest mt-2 uppercase opacity-90">
                        {character.nome} {character.sobrenome}
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Character Card */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="relative group overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                            {/* Image Placeholder */}
                            <div className="aspect-[3/4] w-full bg-muted relative overflow-hidden flex items-end justify-center group-hover:scale-105 transition-transform duration-500">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
                                {character.image && character.image !== "default.jpg" ? (
                                    <img
                                        src={character.image}
                                        alt={character.nome}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <User className="w-32 h-32 text-muted-foreground/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                )}
                                <div className="relative z-20 pb-8 text-center text-white px-4">
                                    <h2 className="text-3xl font-bold drop-shadow-md">{character.codinome}</h2>
                                    <p className="text-sm text-gray-300 uppercase tracking-widest drop-shadow-sm">{character.ocupacao}</p>
                                </div>
                            </div>

                            <div className="p-6 grid grid-cols-2 gap-4 text-sm relative bg-card">
                                <div className="space-y-1 col-span-2 md:col-span-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Nome Completo</p>
                                    <p className="font-medium">{character.nome} {character.sobrenome}</p>
                                </div>
                                <div className="space-y-1 col-span-2 md:col-span-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Raça</p>
                                    <p className="font-medium flex items-center gap-2"><Dna className="w-3 h-3 text-primary" /> {character.raca}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Altura</p>
                                    <p className="font-medium flex items-center gap-2"><Ruler className="w-3 h-3 text-primary" /> {character.altura}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Peso</p>
                                    <p className="font-medium flex items-center gap-2"><Weight className="w-3 h-3 text-primary" /> {character.peso}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Idade</p>
                                    <p className="font-medium flex items-center gap-2"><Calendar className="w-3 h-3 text-primary" /> {character.idade}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Sexo</p>
                                    <p className="font-medium">{character.sexo}</p>
                                </div>
                                <div className="col-span-2 pt-4 border-t border-border mt-2 space-y-2">
                                    <div className="flex justify-between items-center bg-secondary/30 p-2 rounded text-xs md:text-sm">
                                        <span className="text-muted-foreground font-semibold">Habilidade Principal</span>
                                        <span className="font-bold text-primary">{character.habilidadeInfo}</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-secondary/30 p-2 rounded text-xs md:text-sm">
                                        <span className="text-muted-foreground font-semibold">Estilo de Luta</span>
                                        <span className="font-bold text-primary">{character.estilo}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats & Info */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Attributes Section */}
                        <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-primary" />
                                    Atributos
                                </h3>
                                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Total: {totalAttributes}
                                </div>
                            </div>

                            <div className="space-y-4">
                                {attributes.map((attr) => (
                                    <AttributeRow key={attr.label} {...attr} max={50} />
                                ))}
                            </div>
                        </div>

                        {/* Relations & Bio Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="rounded-2xl border border-border bg-card shadow-sm p-6 space-y-4">
                                <h3 className="text-lg font-bold flex items-center gap-2 text-muted-foreground">
                                    <Users className="w-4 h-4" /> Filiação
                                </h3>
                                <ul className="space-y-2 text-sm">
                                    {/* Placeholder as we stored generic JSON */}
                                    <li className="flex justify-between border-b border-border/50 pb-2 last:border-0 last:pb-0">
                                        <span className="text-muted-foreground">Informação</span>
                                        <span className="font-medium">Não disponível</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-border bg-card shadow-sm p-6 space-y-4">
                                <h3 className="text-lg font-bold flex items-center gap-2 text-muted-foreground">
                                    <Mic className="w-4 h-4" /> Voz
                                </h3>
                                <div className="bg-secondary/30 p-3 rounded-lg text-sm">
                                    <p className="text-muted-foreground text-xs mb-1">Referência</p>
                                    <p className="font-medium">{character.vozReference || "Nenhuma referência"}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-card shadow-sm p-6 space-y-4">
                            <h3 className="text-lg font-bold flex items-center gap-2 text-muted-foreground">
                                <ScrollText className="w-4 h-4" /> Biografia
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">Personalidade</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {character.personalidade || "Sem descrição."}
                                    </p>
                                </div>
                                <div className="h-px bg-border/50" />
                                <div>
                                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">História</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {character.historia || "Sem história registrada."}
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Technical Tables */}
                <div className="grid grid-cols-1 gap-8">

                    {/* Weapons & Items */}
                    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                        <div className="bg-secondary/50 p-4 border-b border-border">
                            <h3 className="font-bold flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-orange-500" />
                                Armas e Itens
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-secondary/30 text-muted-foreground font-semibold uppercase text-xs">
                                    <tr>
                                        <th className="p-4">Item</th>
                                        <th className="p-4">Nome</th>
                                        <th className="p-4">Dano</th>
                                        <th className="p-4">Defesa</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/50">
                                    {/* @ts-ignore */}
                                    {weapons.length > 0 ? weapons.map((item: any, idx: number) => (
                                        <tr key={idx} className="hover:bg-muted/50 transition-colors">
                                            <td className="p-4 font-medium">{item.item}</td>
                                            <td className="p-4">{item.nome}</td>
                                            <td className="p-4 text-red-500 font-bold">{item.dano}</td>
                                            <td className="p-4 text-blue-500">{item.defesa}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td className="p-4 text-muted-foreground italic" colSpan={4}>Nenhum item registrado.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Techniques */}
                    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                        <div className="bg-secondary/50 p-4 border-b border-border">
                            <h3 className="font-bold flex items-center gap-2">
                                <Zap className="w-5 h-5 text-yellow-500" />
                                Técnicas
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-secondary/30 text-muted-foreground font-semibold uppercase text-xs">
                                    <tr>
                                        <th className="p-4">Nome</th>
                                        <th className="p-4">Efeito</th>
                                        <th className="p-4">Custo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/50">
                                    {/* @ts-ignore */}
                                    {techniques.length > 0 ? techniques.map((tech: any, idx: number) => (
                                        <tr key={idx} className="hover:bg-muted/50 transition-colors">
                                            <td className="p-4 font-medium">{tech.nome}</td>
                                            <td className="p-4 text-muted-foreground">{tech.efeito}</td>
                                            <td className="p-4">{tech.custo}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td className="p-4 text-muted-foreground italic" colSpan={3}>Nenhuma técnica registrada.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
