const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient()
async function main() {
    const person = [
        {
            id: 1,
            nome: 'Mandara',
            image: 'mandara.png',
            image2: 'Mandara pose.png',
            peso: 78,           
            idade: 21,           
            habilidade: 'agilidade',      
            raca : 'humano',             
            sexo: 'masculino',  
            classe: 'guerreiro',          
            armas: "facão",           
            estilo_de_luta: 'capoeira'  
        },
        {
            id: 2,
            nome: 'Mara',
            image: 'mara.png',
            image2: 'mara P.png',
            peso: 62,           
            idade: 18,           
            habilidade: 'Magia das trevas',      
            raca : 'Furiadis',             
            sexo: 'feminino', 
            classe: "maga",           
            armas: "trevas e fogo",           
            estilo_de_luta: 'magia'
        },
        {
            id: 3,
            nome: 'Ariane',
            image: 'ariane.png',
            image2: 'Ariane_pose.png',
            peso: 79,           
            idade: 32,           
            habilidade: 'força sobrehumana',      
            raca : 'elfo',             
            sexo: 'feminino',  
            classe: 'pirata',          
            armas: "espada / pistola",           
            estilo_de_luta: 'esgrima'

        },
      
        
    ];


    for (let persona of person) {
        await prisma.person.upsert({
            where: { id: persona.id },
            update: {},
            create: {
                nome: persona.nome,
                image: persona.image,
                image2: persona.image2,
                peso: persona.peso,           
                idade: persona.idade,           
                habilidade: persona.habilidade,      
                raca : persona.raca,             
                sexo: persona.sexo,  
                classe: persona.classe,          
                armas: persona.armas,           
                estilo_de_luta: persona.estilo_de_luta
                
            }
        });
    }
}
main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })