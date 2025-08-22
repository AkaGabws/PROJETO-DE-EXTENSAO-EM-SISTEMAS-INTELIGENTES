const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Importar rotas
const produtosRoutes = require('./routes/produtos');
const vendasRoutes = require('./routes/vendas');

// Rota de teste
app.get("/", (req, res) => {
  res.json({
    status: "sucesso",
    mensagem: "API Estoque rodando ",
    versao: "2.0.0",
    endpoints: {
      produtos: "/api/produtos",
      vendas: "/api/vendas"
    }
  });
});

// Usar rotas
app.use('/api/produtos', produtosRoutes);
app.use('/api/vendas', vendasRoutes);

// Middleware para tratar rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    status: "erro",
    mensagem: "Rota não encontrada"
  });
});

// Middleware para tratamento global de erros
app.use((error, req, res, next) => {
  console.error('Erro não tratado:', error);
  
  res.status(500).json({
    status: "erro",
    mensagem: "Erro interno do servidor"
  });
});

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor rodando em http://localhost:${PORT}`);
  console.log(` API de Produtos: http://localhost:${PORT}/api/produtos`);
  console.log(` API de Vendas: http://localhost:${PORT}/api/vendas`);
});
