const fs = require('fs');
const path = require('path');

const dados = JSON.parse(fs.readFileSync(path.join(__dirname, 'equipamentos.json'), 'utf8'));

let totalParadas = 0;

console.log('=== EQUIPAMENTOS PARADOS ===');

dados.forEach((equipamento) => {
    if (equipamento.operacional === false) {
        console.log(equipamento);
        totalParadas++;
    }
});

console.log(`\nTotal de equipamentos parados: ${totalParadas}`);
