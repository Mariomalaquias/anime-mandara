const { PrismaClient } = require('./src/generated/prisma');
const prisma = new PrismaClient();

async function main() {
    console.log('Checking database table...');
    try {
        // Attempt to count records to verify table existence
        const count = await prisma.person.count();
        console.log(`Table 'Person' exists. Record count: ${count}`);

        // Attempt to create a dummy record to verify write permissions and schema match
        console.log('Attempting to create a test record...');
        const testPerson = await prisma.person.create({
            data: {
                nome: "Test User",
                codinome: "Tester",
                // Minimum required fields based on schema defaults/optionals
            }
        });
        console.log('Successfully created test record:', testPerson.id);

        // Cleanup
        await prisma.person.delete({ where: { id: testPerson.id } });
        console.log('Successfully deleted test record.');

    } catch (e) {
        console.error('ERROR:', e.message);
        if (e.code) console.error('Error Code:', e.code);
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
