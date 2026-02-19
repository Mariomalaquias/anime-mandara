"use client";

import React, { useState } from "react";
import { createCharacter, updateCharacter } from "@/app/actions/character";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Sword,
    Shield,
    Heart,
    Zap,
    Sparkles,
    Brain,
    Plus,
    Trash2,
    Save,
    ArrowLeft,
    Image as ImageIcon,
} from "lucide-react";

interface CharacterFormProps {
    initialData?: any;
    isEdit?: boolean;
}

export default function CharacterForm({ initialData = {}, isEdit = false }: CharacterFormProps) {
    // Helper to safely parse JSON if it comes as string (should be object from server action return, but safety first)
    // Actually from Prisma it comes as object/JsonValue.
    const safeJson = (data: any) => {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (typeof data === 'string') {
            try { return JSON.parse(data); } catch { return []; }
        }
        return [];
    }

    const [armas, setArmas] = useState<any[]>(safeJson(initialData.armas));
    const [itens, setItens] = useState<any[]>(safeJson(initialData.itens));
    const [tecnicas, setTecnicas] = useState<any[]>(safeJson(initialData.tecnicas));
    const [isPending, setIsPending] = useState(false);
    const [imageUrl, setImageUrl] = useState(initialData.image || "");

    const addArma = () => {
        setArmas([...armas, { item: "", nome: "", dano: 0, defesa: 0 }]);
    };

    const removeArma = (index: number) => {
        setArmas(armas.filter((_, i) => i !== index));
    };

    const updateArma = (index: number, field: string, value: any) => {
        const newArmas = [...armas];
        newArmas[index] = { ...newArmas[index], [field]: value };
        setArmas(newArmas);
    };

    const addTecnica = () => {
        setTecnicas([...tecnicas, { nome: "", efeito: "", custo: "" }]);
    };

    const removeTecnica = (index: number) => {
        setTecnicas(tecnicas.filter((_, i) => i !== index));
    };

    const updateTecnica = (index: number, field: string, value: any) => {
        const newTecnicas = [...tecnicas];
        newTecnicas[index] = { ...newTecnicas[index], [field]: value };
        setTecnicas(newTecnicas);
    };

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsPending(true);
        const formData = new FormData(event.currentTarget);

        // Append JSON fields
        formData.set("armas", JSON.stringify(armas));
        formData.set("itens", JSON.stringify([]));
        formData.set("tecnicas", JSON.stringify(tecnicas));
        formData.set("filiacao", JSON.stringify({})); // Placeholder

        try {
            if (isEdit && initialData.id) {
                await updateCharacter(initialData.id, formData);
            } else {
                await createCharacter(formData);
            }
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar personagem");
        } finally {
            setIsPending(false);
        }
    }

    return (
        <div className="min-h-screen bg-background text-foreground p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-6">

                <Link href={isEdit ? `/personagens/${initialData.id}` : "/"} className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> {isEdit ? "Voltar para Detalhes" : "Voltar para o Início"}
                </Link>

                <h1 className="text-3xl font-bold text-center uppercase tracking-widest">
                    {isEdit ? "Editar Personagem" : "Criar Novo Personagem"}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Image & Basic Info Wrapper */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* Image Preview Side */}
                        <div className="col-span-1 space-y-4">
                            <div className="aspect-[3/4] rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-card overflow-hidden relative group">
                                {imageUrl ? (
                                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => {
                                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x400?text=Erro+na+Imagem";
                                    }} />
                                ) : (
                                    <div className="text-center p-4 text-muted-foreground">
                                        <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                        <p className="text-xs">Preview da Imagem</p>
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">URL da Imagem</label>
                                <input
                                    name="image"
                                    className="w-full p-2 rounded bg-secondary/50 border border-border text-xs"
                                    placeholder="https://..."
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                />
                                <p className="text-[10px] text-muted-foreground">Cole o link de uma imagem (JPG, PNG)</p>
                            </div>
                        </div>

                        {/* Basic Info */}
                        <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-card p-6 rounded-xl border border-border h-fit">
                            <h2 className="col-span-1 md:col-span-2 text-xl font-bold text-primary mb-2">Dados Básicos</h2>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Nome</label>
                                <input name="nome" defaultValue={initialData.nome} required className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Sadiki" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Sobrenome</label>
                                <input name="sobrenome" defaultValue={initialData.sobrenome} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Maximus" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Codinome</label>
                                <input name="codinome" defaultValue={initialData.codinome} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Jaguar" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Ocupação</label>
                                <input name="ocupacao" defaultValue={initialData.ocupacao} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Professor" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Idade</label>
                                    <input name="idade" defaultValue={initialData.idade} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: 56 anos" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Sexo</label>
                                    <select name="sexo" defaultValue={initialData.sexo || "Masculino"} className="w-full p-2 rounded bg-secondary/50 border border-border">
                                        <option value="Masculino">Masculino</option>
                                        <option value="Feminino">Feminino</option>
                                        <option value="Outro">Outro</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Altura</label>
                                    <input name="altura" defaultValue={initialData.altura} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: 1,80 m" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Peso</label>
                                    <input name="peso" defaultValue={initialData.peso} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: 105 kg" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Raça</label>
                                <input name="raca" defaultValue={initialData.raca} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Humano" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Habilidade Principal</label>
                                <input name="habilidadeInfo" defaultValue={initialData.habilidadeInfo} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Agilidade" />
                            </div>
                            <div className="col-span-1 md:col-span-2 space-y-2">
                                <label className="text-sm font-medium">Estilo de Luta</label>
                                <input name="estilo" defaultValue={initialData.estilo} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Capothay" />
                            </div>
                        </div>
                    </div>

                    {/* Attributes */}
                    <div className="bg-card p-6 rounded-xl border border-border">
                        <h2 className="text-xl font-bold text-primary mb-4">Atributos</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {[
                                { label: "Ataque", name: "ataque", icon: Sword, color: "text-red-500" },
                                { label: "Defesa", name: "defesa", icon: Shield, color: "text-blue-500" },
                                { label: "Vida", name: "vida", icon: Heart, color: "text-green-500" },
                                { label: "Agilidade", name: "agilidade", icon: Zap, color: "text-yellow-500" },
                                { label: "Magia", name: "magia", icon: Sparkles, color: "text-purple-500" },
                                { label: "Inteligência", name: "inteligencia", icon: Brain, color: "text-cyan-500" },
                            ].map((attr) => (
                                <div key={attr.name} className="space-y-2">
                                    <label className="flex items-center gap-2 font-medium">
                                        <attr.icon className={`w-4 h-4 ${attr.color}`} />
                                        {attr.label}
                                    </label>
                                    <input type="number" name={attr.name} defaultValue={initialData[attr.name] || 0} className="w-full p-2 rounded bg-secondary/50 border border-border" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Weapons */}
                    <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-primary">Armas e Itens</h2>
                            <Button type="button" onClick={addArma} variant="outline" size="sm" className="gap-2">
                                <Plus className="w-4 h-4" /> Adicionar
                            </Button>
                        </div>

                        {armas.map((arma, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-secondary/20 rounded-lg relative group">
                                <button type="button" onClick={() => removeArma(index)} className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Tipo/Item</label>
                                    <input value={arma.item} onChange={(e) => updateArma(index, 'item', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="Ex: Arma Principal" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Nome</label>
                                    <input value={arma.nome} onChange={(e) => updateArma(index, 'nome', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="Ex: Facão" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Dano</label>
                                    <input type="number" value={arma.dano} onChange={(e) => updateArma(index, 'dano', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="0" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Defesa</label>
                                    <input type="number" value={arma.defesa} onChange={(e) => updateArma(index, 'defesa', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="0" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Techniques */}
                    <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-primary">Técnicas</h2>
                            <Button type="button" onClick={addTecnica} variant="outline" size="sm" className="gap-2">
                                <Plus className="w-4 h-4" /> Adicionar
                            </Button>
                        </div>

                        {tecnicas.map((tech, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-secondary/20 rounded-lg relative group">
                                <button type="button" onClick={() => removeTecnica(index)} className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Nome</label>
                                    <input value={tech.nome} onChange={(e) => updateTecnica(index, 'nome', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="Nome da técnica" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Efeito</label>
                                    <input value={tech.efeito} onChange={(e) => updateTecnica(index, 'efeito', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="Descrição do efeito" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground">Custo</label>
                                    <input value={tech.custo} onChange={(e) => updateTecnica(index, 'custo', e.target.value)} className="w-full p-2 rounded bg-background border border-border text-sm" placeholder="Ex: 5 Agilidade" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bio */}
                    <div className="bg-card p-6 rounded-xl border border-border space-y-6">
                        <h2 className="text-xl font-bold text-primary">Biografia</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Personalidade</label>
                            <textarea name="personalidade" defaultValue={initialData.personalidade} rows={3} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Descreva a personalidade..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">História</label>
                            <textarea name="historia" defaultValue={initialData.historia} rows={5} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Conte a história do personagem..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Referência de Voz</label>
                            <input name="vozReference" defaultValue={initialData.vozReference} className="w-full p-2 rounded bg-secondary/50 border border-border" placeholder="Ex: Donato (Tom 0.76)" />
                        </div>
                    </div>

                    <div className="sticky bottom-4 flex justify-end">
                        <Button type="submit" disabled={isPending} className="shadow-lg" size="lg">
                            {isPending ? "Salvando..." : (
                                <>
                                    <Save className="mr-2 w-4 h-4" /> {isEdit ? "Atualizar Personagem" : "Salvar Personagem"}
                                </>
                            )}
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
}
