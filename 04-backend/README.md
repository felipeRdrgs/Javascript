# Aulas de backend — Node.js e JSON

Este diretório reúne materiais de aulas de backend recebidos em diferentes arquivos ZIP. Os nomes e a estrutura das pastas foram preservados para manter a organização original das atividades.

## Conteúdo

- `AULA12/EXERCICIOS BACKEND/` contém três programas: gravar sensores em JSON, cadastrar ferramentas pelo terminal e gerar um relatório de inspeção. Eles praticam `fs.writeFile`, `JSON.stringify`, arrays/objetos, laços e `every()`.
- `AULA7/`, `AULA13/` e `AULA14/` contêm arquivos JSON de exemplo para produtos, manutenção, sensores e máquinas.
- `AULA16/FELIPE RODRIGUES - projeto/projeto/` contém o README do exercício de cadastro e o arquivo de dados `funcionariosJSON` (sem extensão, como veio no ZIP; o README da atividade menciona `funcionarios.json`). `cadastro.js` e `consulta.js` não estavam no ZIP recebido.
- `AULA17/` reúne exercícios com máquinas e JSON: leitura de dados, busca por ID, relatórios, inclusão com validação, atualização e remoção de registros. `maquinas.json` contém os dados usados nos exemplos; `aula9.js` e `aula10.js` vieram vazios.
- `AULA6/somativa/somativa_html/index.html` é uma atividade HTML da somativa. A cópia idêntica que também aparecia em outra pasta do ZIP foi omitida.

## Executar os exercícios da Aula 12

A dependência `readline-sync` já está declarada no `package.json` da raiz do repositório. Instale as dependências uma vez na raiz com `npm install`. Depois, entre na pasta do exercício para que os arquivos JSON sejam lidos ou gravados ao lado dos scripts:

```bash
cd "04-backend/AULA12/EXERCICIOS BACKEND"
node exercicio1_sensores.js
node exercicio2_ferramentas.js
node exercicio3_inspecao.js
```

Os programas de gravação podem substituir os JSON com o mesmo nome na pasta ao serem executados.

## Aula 17 — registros de máquinas

Os scripts da `AULA17/` trabalham com `maquinas.json` ao lado dos arquivos JavaScript. As atividades passam por leitura, busca, relatórios e operações de inclusão, atualização e remoção. Alguns exemplos gravam mudanças no arquivo JSON; use uma cópia se quiser preservar os dados originais.

## O que foi deduplicado

O ZIP continha históricos `.git`, `node_modules`, configurações de pacote repetidas e cópias antigas da pasta `Javascript`. Esses itens não foram importados: o histórico não é conteúdo de aula, a dependência já existe na raiz e os exercícios JavaScript correspondentes já estão organizados nas pastas `01-fundamentos/`, `02-revisao/` e `03-persistencia-json/`. Também não foi repetido o desafio de produção da Aula 6, que já é coberto por `01-fundamentos/exercicio1.js`, nem as cópias idênticas de exercícios da recuperação.

O material novo do ZIP é focado em Node.js e arquivos JSON. Não encontrei nele exemplos de Express, rotas/API de servidor ou arquivos SQL. Para as Aulas 13 e 14, o ZIP trouxe conjuntos de dados, mas não os scripts JavaScript correspondentes.
