// Contexto: Uma célula de manufatura automatizada precisa registrar os parâmetros de 3 sensores de temperatura e pressão instalados em um reator. 
// Requisitos: 
// Criar arquivo exercicio1_sensores.js. 
// Definir array com 3 objetos contendo: codigo (inteiro), tipo ("Temperatura" / "Pressão"), leituraAtual (decimal) e status ("Operando" / "Alerta"). 
// Converter com indentação de 2 espaços e gravar fisicamente em sensores.json. 
// Exibir mensagem de sucesso no terminal ao finalizar. 
const fs = require('fs');

const sensores = [
  { codigo: 1, tipo: "Temperatura", leituraAtual: 75.5, status: "Operando" },
  { codigo: 2, tipo: "Pressão", leituraAtual: 1.2, status: "Alerta" },
  { codigo: 3, tipo: "Temperatura", leituraAtual: 80.0, status: "Operando" }
];  

const jsonSensores = JSON.stringify(sensores, null, 2);

fs.writeFile('sensores.json', jsonSensores, (err) => {
  if (err) {
    console.error('Erro ao gravar o arquivo:', err);
  } else {
    console.log('Arquivo gravado com sucesso!');
  }
});