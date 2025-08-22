const express = require('express');
const router = express.Router();
const Venda = require('../models/Venda');

// Middleware para padronizar respostas de erro
const errorResponse = (res, statusCode, message) => {
  res.status(statusCode).json({
    status: "erro",
    mensagem: message
  });
};

// Middleware para padronizar respostas de sucesso
const successResponse = (res, data, statusCode = 200) => {
  res.status(statusCode).json({
    status: "sucesso",
    dados: data
  });
};

// GET /api/vendas - Listar todas as vendas
router.get('/', async (req, res) => {
  try {
    const vendas = await Venda.getAll();
    successResponse(res, vendas);
  } catch (error) {
    console.error('Erro ao buscar vendas:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// GET /api/vendas/relatorio/produtos - Relatório de vendas por produto
router.get('/relatorio/produtos', async (req, res) => {
  try {
    const relatorio = await Venda.getRelatorioPorProduto();
    successResponse(res, relatorio);
  } catch (error) {
    console.error('Erro ao gerar relatório:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// GET /api/vendas/periodo - Vendas por período (usando query params)
router.get('/periodo', async (req, res) => {
  try {
    const { dataInicio, dataFim } = req.query;
    
    if (!dataInicio || !dataFim) {
      return errorResponse(res, 400, 'Parâmetros dataInicio e dataFim são obrigatórios');
    }
    
    // Validação básica de formato de data
    const dataRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dataRegex.test(dataInicio) || !dataRegex.test(dataFim)) {
      return errorResponse(res, 400, 'Formato de data inválido. Use YYYY-MM-DD');
    }

    // Verificar se data início é menor que data fim
    if (new Date(dataInicio) > new Date(dataFim)) {
      return errorResponse(res, 400, 'Data de início deve ser menor que data de fim');
    }

    const vendas = await Venda.getByPeriodo(dataInicio, dataFim);
    successResponse(res, vendas);
  } catch (error) {
    console.error('Erro ao buscar vendas por período:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// GET /api/vendas/:id - Buscar venda por ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
      return errorResponse(res, 400, 'ID inválido');
    }

    const venda = await Venda.getById(id);
    
    if (!venda) {
      return errorResponse(res, 404, 'Venda não encontrada');
    }

    successResponse(res, venda);
  } catch (error) {
    console.error('Erro ao buscar venda:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// POST /api/vendas - Criar nova venda
router.post('/', async (req, res) => {
  try {
    const venda = req.body;

    // Validação dos dados
    const errors = Venda.validate(venda);
    if (errors.length > 0) {
      return errorResponse(res, 400, errors.join(', '));
    }

    const novaVenda = await Venda.create(venda);
    successResponse(res, novaVenda, 201);
  } catch (error) {
    console.error('Erro ao criar venda:', error);
    
    if (error.message.includes('Produto não encontrado')) {
      errorResponse(res, 404, error.message);
    } else if (error.message.includes('Estoque insuficiente')) {
      errorResponse(res, 400, error.message);
    } else {
      errorResponse(res, 500, 'Erro interno do servidor');
    }
  }
});

module.exports = router;
