# JavaScript — trilha de estudos

Repositório de exercícios práticos de JavaScript executados com Node.js. O conteúdo foi organizado em uma sequência de estudo e preserva as atividades originais disponíveis neste repositório.

## Navegação

| Etapa | Pasta | Conteúdo principal |
|---|---|---|
| 1. Fundamentos | [`01-fundamentos/`](01-fundamentos/) | Entrada de dados, variáveis, operadores, condicionais, laços e médias. |
| 2. Revisão e funções | [`02-revisao/`](02-revisao/) | Problemas de revisão, arrays, objetos, funções e módulos CommonJS. |
| 3. Persistência com JSON | [`03-persistencia-json/`](03-persistencia-json/) | Arquivos JSON, leitura e escrita com `fs`, filtros, relatórios e tratamento de erros. |
| 4. Aulas de backend | [`04-backend/`](04-backend/) | Exercícios com Node.js, leitura e escrita de JSON e operações sobre registros. |

## Conteúdo por exercício

### 1. Fundamentos — `01-fundamentos/`

- `exercicio1.js` — entrada numérica, multiplicação e cálculo da produção por turno.
- `exercicio2.js` — texto, inteiros e decimais; cálculo e formatação de valores monetários.
- `exercicio3.js` — comparação de limites e condição composta com `&&`.
- `exercicio4.js` — classificação por faixas com `if` e `else if`.
- `exercicio5.js` — repetição com `for` e cálculo por ciclo.
- `exercicio6.js` — acumulador, repetição de entradas e cálculo de média.

### 2. Revisão e funções — `02-revisao/`

- `rec01_producao.js` e `rec02_materiais.js` — entrada de dados e cálculos aritméticos.
- `rec03_oleo.js` e `rec04_vibracao.js` — condições e classificação de valores.
- `rec05_ciclos.js` e `rec06_media.js` — laços, acumulação e média.
- `rec07_setores.js` — criação e leitura de arrays.
- `rec08_ferramentas.js` — arrays de objetos e classificação de estoque.
- `rec09_aproveitamento.js` — declaração e chamada de funções, retorno e classificação de resultados.
- `app.js` e `funcoesOrcamento.js` — divisão do programa em arquivos, `require`/`module.exports` e cálculo de orçamento.

### 3. Persistência com JSON — `03-persistencia-json/`

- `ex01_equipamentos.js` — converter objetos para JSON com `JSON.stringify` e gravar com `fs`.
- `ex02_leitura_equipamentos.js` e `ex03_maquinas_paradas.js` — ler e interpretar JSON, percorrer listas e filtrar equipamentos.
- `ex04_consulta_sensores.js` — percorrer dados e contar sensores em alerta.
- `ex05_estoque.js` — calcular totais a partir de uma lista de materiais.
- `ex06_consultar_temperatura.js` — validação e tratamento de exceções com `try`/`catch`.
- `ex07_consulta_meta.js` — percentuais, decisões condicionais e resumo de metas.
- Os arquivos `.json` da pasta são conjuntos de dados usados pelos exercícios.

### 4. Aulas de backend — `04-backend/`

- `AULA12/EXERCICIOS BACKEND/` — registro de sensores e ferramentas, criação de relatório de inspeção e uso de JSON.
- `AULA7/`, `AULA13/` e `AULA14/` — conjuntos de dados de produtos, manutenção, sensores e máquinas.
- `AULA16/` — enunciado e dados de exemplo para um exercício de cadastro de funcionários; os arquivos `cadastro.js` e `consulta.js` não vieram no ZIP.
- `AULA17/` — exercícios de leitura, busca, relatório, inclusão, atualização e remoção de máquinas usando JavaScript e JSON.
- `AULA6/somativa/` — uma cópia da página HTML da somativa. O desafio de cálculo de produção não foi repetido, pois a mesma atividade já está em `01-fundamentos/exercicio1.js`.
- Consulte [`04-backend/README.md`](04-backend/README.md) para instruções, deduplicação e observações sobre os arquivos recebidos.

## Como executar

É necessário ter Node.js instalado. Na primeira vez, instale a dependência de entrada de dados na raiz do repositório:

```bash
npm install
```

Execute cada arquivo a partir da raiz, usando seu caminho. Por exemplo:

```bash
node 01-fundamentos/exercicio1.js
node 02-revisao/rec07_setores.js
node 02-revisao/app.js
node 03-persistencia-json/ex05_estoque.js
```

Os exercícios interativos pedem os valores no terminal. Os caminhos dos arquivos JSON são resolvidos a partir da pasta do próprio exercício, então os programas de persistência também podem ser executados a partir da raiz.

## Conceitos reunidos

O material atual cobre variáveis (`const` e `let`), entrada e saída pelo terminal, operadores, strings e números, condicionais, laços `for`, acumuladores, arrays, objetos, funções, módulos CommonJS, JSON, operações de arquivo com `fs` (síncronas e por callback), métodos `forEach`, `filter` e `every`, cálculos e tratamento básico de erros.

Este índice descreve o material que está versionado neste repositório; ele não cria aulas ou tópicos que não estejam representados pelos arquivos existentes.
