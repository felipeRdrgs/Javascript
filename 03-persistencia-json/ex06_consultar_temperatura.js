const fs = require("fs");
const path = require("path");

try {
    const dados = fs.readFileSync(path.join(__dirname, "temperaturas.json"), "utf8");
    const temperaturas = JSON.parse(dados);

for (let temperatura of temperaturas.temperaturas) {
    if (temperatura > 350) {
        throw new Error(`Temperatura acima do limite operacional: ${temperatura} °C`);
        }
        console.log(`Temperatura ${temperatura} °C: NORMAL`);
    }

} catch (erro) {
    console.log("ERRO:", erro.message);
}
