const entrada = require('readline-sync');
const fs = require('fs');

const qtdFerramentas = entrada.questionInt('Quantas ferramentas deseja registrar? ');
const ferramentas = [];

for (let i = 0; i < qtdFerramentas; i++) {
  const nome = entrada.question('Nome da ferramenta: ');
  const quantidade = entrada.questionInt('Quantidade: ');
  const custoUnitario = entrada.questionFloat('Custo unitário: ');
  ferramentas.push({ nome, quantidade, custoUnitario });
}


const jsonFerramentas = JSON.stringify(ferramentas, null, 2);

fs.writeFile('ferramentas.json', jsonFerramentas, (err) => {
  if (err) {
    console.error('Erro ao gravar o arquivo:', err);
  } else {
    console.log(`Arquivo gravado com sucesso! Total de ferramentas registradas: ${ferramentas.length}`);
  }
});
