const dns = require('dns');
const host = 'db.upvfpixwpxsjpxfxiquz.supabase.co';

console.log(`Resolving IPv4 for ${host}...`);
dns.resolve4(host, (err, addresses) => {
    if (err) {
        console.error('DNS Resolve4 Error:', err);
    } else {
        console.log('IPv4 Addresses:', addresses);
    }
});
