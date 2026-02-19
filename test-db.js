const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    console.log('Testing connection...')
    try {
        await prisma.$connect()
        console.log('Successfully connected to database!')
    } catch (e) {
        console.error('Connection failed:')
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
