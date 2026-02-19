"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import Link from "next/link"

export const PersonCreate = () => {

    const [name, setName] = useState('')
    const [peso, setPeso] = useState('')
    return (
        <>
            <Button><Link href="/">Voltar</Link></Button>
            <div className="flex ">
                <p className="text-lg font-medium w-24">Nome:</p>
                <input 
                className="border rounded-lg"
                type="text"
                placeholder="Digite o Nome"
                value={name}
                onChange={e => setName(e.target.value)}     
            />
            </div>
            <div className="flex ">
                <p className="text-lg font-medium w-24">Peso:</p>
                <input 
                className="border rounded-lg"
                type="text"
                placeholder="Digite o Peso"
                value={peso}
                onChange={e => setPeso(e.target.value)}     
            />
            </div>
            
        </>
    )
}



// nome: 'Mandara',
//             image: 'mandara.png',
//             image2: 'Mandara pose.png',
//             peso: 78,           
//             idade: 21,           
//             habilidade: 'agilidade',      
//             raca : 'humano',             
//             sexo: 'masculino',  
//             classe: 'guerreiro',          
//             armas: "facão",           
//             estilo_de_luta: 'capoeira'  