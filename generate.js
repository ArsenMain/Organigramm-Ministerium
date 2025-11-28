import { Client } from 'pg'
import * as fs from 'fs';
import { exec } from 'child_process';
import { loadEnvFile } from 'process';

loadEnvFile();

const client = new Client({
    user: process.env.DBUSER,
    port: process.env.PORT,
    password: process.env.PASSWD,
    host: process.env.HOST,
    database: 'ministerium'
})
 
console.log('Versuche Verbindung zur Datenbank...\n');

try {
    await client.connect();
} catch (error) {
    throw new Error('Verbindung zur Datenbank fehlgeschlagen! Möglicherweise wurde der falsche Host beim Starten des Skripts gegeben.');
}

console.log('Verbindung erfolgreich\n');


const query = 'select s1.s_id, s1.s_name, s1.s_chef_abteilung_id, s2.s_name as chef_name from sektionen as s1 ' +
'inner join sektionen as s2 ' +
'on s1.s_chef_abteilung_id = s2.s_id'
;

const res = await client.query(query);
let content = 'graph BT\nsubgraph 1\ndirection BT\n';

console.log('Füge Sektionen zur Hierarchie...');

res.rows.forEach(
    (row) => {
        content += row.s_name.replaceAll(' ', '_') + ' --> ' + row.chef_name.replaceAll(' ', '_') + '\n';
    }
);

content += 'end';

console.log('\n');

console.log('Versuche Mermaid Markdown Datei zu erstellen...\n');

fs.writeFile('./diagramm.mmd', content, err => {
  if (err) {
    console.error(err);
  } else {
    console.log('Dateierstellung erfolgreich!\n');
  }
});

exec('./node_modules/.bin/mmdc -c ./config/mermaid.json -i diagramm.mmd -o diagramm.png -s10', (err, stdout, stderr) => {
    if (err) {
    // node couldn't execute the command
    return;
    }
    console.log(stdout);
});

exec('./node_modules/.bin/mmdc -c ./config/mermaid.json -i diagramm.mmd -o diagramm.svg', (err, stdout, stderr) => {
    if (err) {
    // node couldn't execute the command
    return;
    }
    console.log(stdout);
});
await client.end();
