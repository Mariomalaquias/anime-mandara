try {
    const { PrismaClient } = require('./src/generated/prisma');
    console.log('PrismaClient loaded successfully');
    const prisma = new PrismaClient({
        log: ['query', 'info', 'warn', 'error'],
    });

    async function main() {
        // Manually setting datasource url for testing
        // Note: We need to use valid connection string format
        process.env.DATABASE_URL = "postgresql://postgres:Ciclope%40star88@db.upvfpixwpxsjpxfxiquz.supabase.co:6543/postgres?pgbouncer=true";

        console.log('Attempting to connect to port 6543...');
        try {
            await prisma.$connect();
            console.log('Connected!');
        } catch (e) {
            console.error('CONNECT ERROR:', e.message);
            console.error('FULL ERROR:', e);
        }
    }
    main();
} catch (e) {
    console.error('REQUIRE ERROR:', e.message);
}
