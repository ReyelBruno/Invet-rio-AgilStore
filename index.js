const input = require("readline-sync");
const fs = require("fs");

const ARQUIVO = "./inventario.json";

// Garante persistência de dados (Requisito Extra 1)
if (!fs.existsSync(ARQUIVO))
  fs.writeFileSync(ARQUIVO, JSON.stringify([], null, 2));

function lerDados() {
  return JSON.parse(fs.readFileSync(ARQUIVO, "utf-8"));
}

function salvarDados(dados) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2));
}

// 1. ADICIONAR PRODUTO (Requisito 1)
function adicionar() {
  console.log("\n--- ADICIONAR PRODUTO ---");
  const nome = input.question("Nome: ");
  const categoria = input.question("Categoria: ");
  const qtd = parseInt(input.question("Quantidade: "));
  const preco = parseFloat(input.question("Preco: "));

  const dados = lerDados();
  dados.push({ id: Date.now(), nome, categoria, quantidade: qtd, preco });
  salvarDados(dados);
  console.log("✅ Produto cadastrado!");
}

// 2. LISTAR PRODUTOS (Requisito 2)
function listar() {
  const dados = lerDados();
  console.log("\n--- INVENTARIO ---");
  console.table(dados);
}

// 3. ATUALIZAR PRODUTO (Requisito 3)
function atualizar() {
  const dados = lerDados();
  const id = input.question("\nID do produto para atualizar: ");
  const index = dados.findIndex((p) => p.id.toString() === id);

  if (index !== -1) {
    console.log("Deixe em branco para manter o valor atual.");
    const novoNome =
      input.question(`Novo Nome (${dados[index].nome}): `) || dados[index].nome;
    const novaCat =
      input.question(`Nova Categoria (${dados[index].categoria}): `) ||
      dados[index].categoria;
    const novaQtd =
      input.question(`Nova Qtd (${dados[index].quantidade}): `) ||
      dados[index].quantidade;
    const novoPreco =
      input.question(`Novo Preco (${dados[index].preco}): `) ||
      dados[index].preco;

    dados[index] = {
      ...dados[index],
      nome: novoNome,
      categoria: novaCat,
      quantidade: parseInt(novaQtd),
      preco: parseFloat(novoPreco),
    };
    salvarDados(dados);
    console.log("✅ Atualizado com sucesso!");
  } else {
    console.log("❌ Produto nao encontrado.");
  }
}

// 4. EXCLUIR PRODUTO (Requisito 4)
function excluir() {
  const dados = lerDados();
  const id = input.question("\nID para excluir: ");
  const novosDados = dados.filter((p) => p.id.toString() !== id);

  if (novosDados.length < dados.length) {
    const confirmar = input.keyInYNStrict("Tem certeza que deseja excluir?");
    if (confirmar) {
      salvarDados(novosDados);
      console.log("✅ Removido!");
    }
  } else {
    console.log("❌ ID inexistente.");
  }
}

// 5. BUSCAR PRODUTO (Requisito 5)
function buscar() {
  const dados = lerDados();
  const termo = input.question("\nBuscar por Nome ou ID: ").toLowerCase();
  const resultados = dados.filter(
    (p) => p.nome.toLowerCase().includes(termo) || p.id.toString() === termo
  );

  if (resultados.length > 0) {
    console.table(resultados);
  } else {
    console.log("🔍 Nenhum produto encontrado.");
  }
}

function menu() {
  while (true) {
    console.log("\n=== AGILSTORE ===");
    console.log(
      "1. Adicionar | 2. Listar | 3. Atualizar | 4. Excluir | 5. Buscar | 0. Sair"
    );
    const opt = input.question("Escolha: ");

    if (opt === "1") adicionar();
    else if (opt === "2") listar();
    else if (opt === "3") atualizar();
    else if (opt === "4") excluir();
    else if (opt === "5") buscar();
    else if (opt === "0") break;
    else console.log("Opcao invalida!");
  }
}

menu();
