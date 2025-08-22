# PROJETO DE EXTENSÃO EM SISTEMA INTELIGENTE

API RESTful para gerenciamento de produtos e vendas com controle automático de estoque.

Este README explica detalhadamente como configurar, rodar e consumir a API, especialmente para desenvolvedores de front-end que não estão familiarizados com Node.js ou APIs REST.

## Pré-requisitos
Antes de começar, é necessário ter instalado:

-Node.js (versão 14 ou superior)
-npm (gerenciador de pacotes do Node.js)
-Um editor de código, por exemplo VS Code
-Para testes manuais: Postman, Insomnia ou Thunder Client (opcional)

- **CRUD completo de produtos** (Create, Read, Update, Delete)
- **Registro e listagem de vendas** com atualização automática do estoque
- **Validações robustas** de dados
- **Tratamento padronizado de erros**
- **Relatórios de vendas** por produto e período

## Estrutura do Projeto

```
projeto_uninove/
├── models/
│   ├── Produto.js      # Consultas SQL e lógica do produto
│   └── Venda.js        # Consultas SQL e lógica de vendas
├── routes/
│   ├── produtos.js     # Rotas de produtos
│   └── vendas.js       # Rotas de vendas
├── database.js         # Configuração do SQLite
├── server.js           # Servidor principal
└── estoque.db          # Banco de dados SQLite
```

##  Instalação

1. Clone o repositório
   
  Abra o terminal ou prompt de comando

  Escolha a pasta onde quer salvar o projeto

  Execute o comando:
```bash
git clone https://github.com/AkaGabws/PROJETO-DE-EXTENSAO-EM-SISTEMAS-INTELIGENTES.git
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor:
```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`

O que isso significa:

Todos os endpoints da API estarão disponíveis nessa URL

O front-end vai se conectar a essa URL para buscar ou enviar dados

# Como consumir a API (Front-end)

1. Endpoints de Produtos

  Listar todos os produtos
```bash
GET http://localhost:3000/api/produtos
```
  Exemplo de resposta:
```bash
{
  "status": "sucesso",
  "dados": [
    {
      "id": 1,
      "codigo": "PROD001",
      "nome": "Notebook Dell",
      "descricao": "Notebook Dell Inspiron 15",
      "preco": 3500.00,
      "estoque": 10
    }
  ]
}

```
  Buscar produtos por ID
```bash
GET http://localhost:3000/api/produtos/1
```
  Criar um novo produto
```bash
POST http://localhost:3000/api/produtos
Content-Type: application/json

{
  "codigo": "PROD002",
  "nome": "Mouse Gamer",
  "descricao": "Mouse com DPI ajustável",
  "preco": 150.00,
  "estoque": 20
}
```
  Atualizar produto existente
```bash
PUT http://localhost:3000/api/produtos/1
Content-Type: application/json

{
  "nome": "Notebook Dell Atualizado",
  "preco": 3600.00,
  "estoque": 8
}
```
  Deletar produto
```bash
DELETE http://localhost:3000/api/produtos/1
```
----
2. Endepoints de vendas
   Listar todas as vendas
```bash
DELETE http://localhost:3000/api/vendas
```
  Resgistar nova venda
```bashPOST http://localhost:3000/api/vendas
Content-Type: application/json

{
  "produto_id": 2,
  "quantidade": 3
}
```
  Relatorio de vendas por produtos
```bash
GET http://localhost:3000/api/vendas/relatorio/produtos
```
  Vendas Por período
```bash
GET http://localhost:3000/api/vendas/periodo?dataInicio=2024-01-01&dataFim=2024-01-31
```
# Como lidar Com respostas e erros
Todas as respostar seguem o mesmo padrão: 
  - Sucesso
```Json
{
  "status": "sucesso",
  "dados": { ... }
}
```
  - Erro
```Json
{
  "status": "erro",
  "mensagem": "Descrição do erro"
}
```
## Exemplo de erro comum
- Tentar vender mais unidades que o estoque disponivel:
```Json
{
  "status": "erro",
  "mensagem": "Estoque insuficiente para o produto"
}
```
O front-end deve verificar sempre o campo status e tratar mensagens de erro apropriadamente.

# Testando a API

Para front-end, você pode testar usando:

- Postman: criar requisições para cada endpoint e ver respostas

- Thunder Client: extensão do VS Code para testar rapidamente

- curl: exemplo no terminal

# Resgistro de desenvolvimento (DEVLOG)
Para acompanhar quem fez o quê, veja o arquivo DEVLOG.md. Ele contém todas as contribuições detalhadas por pessoa e módulo, incluindo endpoints implementados, validações e testes, tambem sera o principal documento para usar de base para fazer o ATA.


