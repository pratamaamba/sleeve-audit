import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../fixtures/sleeves.json',import.meta.url),'utf8'));
for(const row of data.records) console.log(`${row.id} ${row.state} ${row.receiptRef}`);
