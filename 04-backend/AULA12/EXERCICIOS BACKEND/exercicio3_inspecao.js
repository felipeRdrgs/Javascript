const fs = require('fs');

const relatorioInspecao = {
  data: "2026-09-23",
  inspetor: "felipe rodrigues",
  amostras: [12.5, 11.8, 12.2, 12.0],
  loteAprovado: false
};


relatorioInspecao.loteAprovado = relatorioInspecao.amostras.every(espessura => espessura >= 12.0);


const jsonRelatorio = JSON.stringify(relatorioInspecao, null, 2);

fs.writeFile('relatorio_inspecao.json', jsonRelatorio, (err) => {
  if (err) {
    console.error('Erro ao gravar o arquivo:', err);
  } else {
    console.log('Relatório de inspeção gravado com sucesso!');
  }
});
