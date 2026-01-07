# Gerenciamento de Produtos - AgilStore

Este projeto é uma aplicação de terminal (CLI) desenvolvida em Node.js para o gerenciamento automatizado do inventário da loja AgilStore.

## 🚀 Tecnologias Utilizadas

- **JavaScript** (Node.js)
- **readline-sync**: Para interação com o usuário via terminal.
- **FS (File System)**: Para persistência de dados em formato JSON.

## 📋 Funcionalidades

- **Adicionar Produto**: Cadastra nome, categoria, quantidade e preço com ID único.
- **Listar Produtos**: Exibe o inventário em formato de tabela organizada.
- **Atualizar Produto**: Permite alterar dados de um item existente pelo ID.
- **Excluir Produto**: Remove itens do estoque após confirmação.
- **Buscar Produto**: Localiza itens por ID ou parte do nome.
- **Persistência**: Os dados são salvos automaticamente no arquivo `inventario.json`.

## 🛠️ Como rodar o projeto localmente

1. Certifique-se de ter o **Node.js** instalado.
2. Clone este repositório ou baixe os arquivos.
3. No terminal, dentro da pasta do projeto, instale as dependências:
   ```bash
   npm install
   ```
