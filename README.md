# API de Estoque - Node.js + Express + SQLite

API RESTful para gerenciamento de produtos e vendas com controle automático de estoque.

## 🚀 Funcionalidades

- **CRUD completo de produtos** (Create, Read, Update, Delete)
- **Registro e listagem de vendas** com atualização automática do estoque
- **Validações robustas** de dados
- **Tratamento padronizado de erros**
- **Relatórios de vendas** por produto e período

## 📁 Estrutura do Projeto

```
projeto_uninove/
├── models/
│   ├── Produto.js      # Modelo com consultas SQL encapsuladas
│   └── Venda.js        # Modelo de vendas com validações
├── routes/
│   ├── produtos.js     # Rotas de produtos
│   └── vendas.js       # Rotas de vendas
├── database.js         # Configuração do SQLite
├── server.js           # Servidor principal
└── estoque.db          # Banco de dados SQLite
```

## 🛠️ Instalação

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor:
```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`

## 📚 Documentação da API

### Respostas Padronizadas

**Sucesso:**
```json
{
  "status": "sucesso",
  "dados": { ... }
}
```

**Erro:**
```json
{
  "status": "erro",
  "mensagem": "Descrição do erro"
}
```

### Endpoints de Produtos

#### GET /api/produtos
Lista todos os produtos.

**Resposta:**
```json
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

#### GET /api/produtos/:id
Busca um produto específico por ID.

#### POST /api/produtos
Cria um novo produto.

**Body:**
```json
{
  "codigo": "PROD001",
  "nome": "Notebook Dell",
  "descricao": "Notebook Dell Inspiron 15",
  "preco": 3500.00,
  "estoque": 10
}
```

**Validações:**
- Nome é obrigatório
- Preço deve ser maior que zero
- Estoque não pode ser negativo
- Código deve ser único (se fornecido)

#### PUT /api/produtos/:id
Atualiza um produto existente.

#### DELETE /api/produtos/:id
Remove um produto.

### Endpoints de Vendas

#### GET /api/vendas
Lista todas as vendas com dados do produto.

**Resposta:**
```json
{
  "status": "sucesso",
  "dados": [
    {
      "id": 1,
      "produto_id": 1,
      "produto": "Notebook Dell",
      "preco": 3500.00,
      "quantidade": 2,
      "valor_total": 7000.00,
      "data": "2024-01-15 10:30:00"
    }
  ]
}
```

#### POST /api/vendas
Registra uma nova venda.

**Body:**
```json
{
  "produto_id": 1,
  "quantidade": 2
}
```

**Validações:**
- Produto deve existir
- Quantidade deve ser maior que zero
- Estoque deve ser suficiente

#### GET /api/vendas/relatorio/produtos
Gera relatório de vendas por produto.

**Resposta:**
```json
{
  "status": "sucesso",
  "dados": [
    {
      "id": 1,
      "nome": "Notebook Dell",
      "preco": 3500.00,
      "total_vendas": 5,
      "quantidade_vendida": 10,
      "valor_total_vendido": 35000.00
    }
  ]
}
```

#### GET /api/vendas/periodo
Busca vendas por período específico usando query parameters.

**Exemplo:** `/api/vendas/periodo?dataInicio=2024-01-01&dataFim=2024-01-31`

## 🔧 Validações Implementadas

### Produtos
- ✅ Nome obrigatório
- ✅ Preço maior que zero
- ✅ Estoque não negativo
- ✅ Código único (se fornecido)

### Vendas
- ✅ Produto deve existir
- ✅ Quantidade maior que zero
- ✅ Estoque suficiente disponível
- ✅ Atualização automática do estoque

## 🚨 Tratamento de Erros

A API retorna códigos de status HTTP apropriados:

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Dados inválidos
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

## 📊 Banco de Dados

O sistema usa SQLite com duas tabelas principais:

### Tabela `produtos`
- `id` (INTEGER PRIMARY KEY)
- `codigo` (TEXT UNIQUE)
- `nome` (TEXT NOT NULL)
- `descricao` (TEXT)
- `preco` (REAL NOT NULL)
- `estoque` (INTEGER DEFAULT 0)

### Tabela `vendas`
- `id` (INTEGER PRIMARY KEY)
- `produto_id` (INTEGER NOT NULL, FOREIGN KEY)
- `quantidade` (INTEGER NOT NULL)
- `data` (TEXT DEFAULT CURRENT_TIMESTAMP)

## 🔄 Melhorias Implementadas

1. **Organização do código** em pastas separadas
2. **Validações robustas** de dados
3. **Tratamento padronizado** de erros
4. **Consultas SQL encapsuladas** em modelos
5. **Relatórios avançados** de vendas
6. **Middleware de tratamento** de erros
7. **Documentação completa** da API

## 🧪 Testando a API

Você pode testar a API usando ferramentas como:
- Postman
- Insomnia
- curl
- Thunder Client (VS Code)

### Exemplo com curl:

```bash
# Listar produtos
curl http://localhost:3000/api/produtos

# Criar produto
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste","preco":100,"estoque":10}'

# Registrar venda
curl -X POST http://localhost:3000/api/vendas \
  -H "Content-Type: application/json" \
  -d '{"produto_id":1,"quantidade":2}'
```
