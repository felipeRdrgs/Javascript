// Importa o módulo nativo do Nodejs usado para ler e manipular arquivos
const fs = require('node:fs');
// Importa o módulo usado para montar caminhos de arquivos corretamente
const path = require("node:path")

// Monta o caminho completo do arquivo maquinas.json
// __dirname representa a pasta onde este arquivo está localizado.
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Carrega as máquinas salvas no arquivo JSON
function carregarDados() {
    // try permite capturar erros de leitura ou de conversão do JSON.
    try {
        // existsSync verifica se o arquivo existe; ! significa "não".
        if(!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            // Sem arquivo, o programa começa com uma lista vazia.
            return [];
        }
        // usa a biblioteca e lê o arquivo como texto usando a codificação UTF-8
        const texto  = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // trim repara e remove os espaços
        if(!texto.trim()) {
            return [];
        }
        // JSON.parse transforma o texto JSON em dados Js.
        return JSON.parse(texto);
    } catch(erro) {
        // Observação: o parâmetro se chama erro, mas o código original usa error.message.
        // Para funcionar corretamente, deveria ser usado erro.message.
        console.error("Erro critico ao carregar dados:", error.message);
        return [];
    }
}

// Executa o carregamento e guarda o resultado na constante dados.
const dados = carregarDados();
// length mostra a quantidade de maquinas
console.log("Maquinas carregadas com sucesso:", dados.length);

// Exporta a função para ser usada em outros arquivos.
module.exports = {
    carregarDados
}