const fs = require('fs');
const path = require('path');

const sensores = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'monitoramento.json'), 'utf8')
);

console.log('=== TODOS OS SENSORES ===');

sensores.forEach((sensor) => {
    console.log(sensor);
});

console.log('\n=== SENSORES EM ALERTA ===');

let totalAlertas = 0;

sensores.forEach((sensor) => {
    if (sensor.status === 'Alerta') {
        console.log(sensor);
        totalAlertas++;
    }
});

console.log(`\nTotal de sensores em alerta: ${totalAlertas}`);
