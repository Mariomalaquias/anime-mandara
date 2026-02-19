import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Testing connection...')
    try {
        await prisma.$connect()
        console.log('Successfully connected to database!')
        // Try to query something simple
        const count = await prisma.person.count()
        console.log(`Found ${count} persons.`)
    } catch (e) {
        console.error('Connection failed:')
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
