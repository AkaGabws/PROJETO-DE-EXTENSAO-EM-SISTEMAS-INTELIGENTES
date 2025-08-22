const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto');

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

// GET /api/produtos - Listar todos os produtos
router.get('/', async (req, res) => {
  try {
    const produtos = await Produto.getAll();
    successResponse(res, produtos);
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// GET /api/produtos/:id - Buscar produto por ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
      return errorResponse(res, 400, 'ID inválido');
    }

    const produto = await Produto.getById(id);
    
    if (!produto) {
      return errorResponse(res, 404, 'Produto não encontrado');
    }

    successResponse(res, produto);
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

// POST /api/produtos - Criar novo produto
router.post('/', async (req, res) => {
  try {
    const produto = req.body;

    // Validação dos dados
    const errors = Produto.validate(produto);
    if (errors.length > 0) {
      return errorResponse(res, 400, errors.join(', '));
    }

    // Verificar se código já existe (se fornecido)
    if (produto.codigo) {
      const codigoExists = await Produto.codigoExists(produto.codigo);
      if (codigoExists) {
        return errorResponse(res, 400, 'Código do produto já existe');
      }
    }

    const novoProduto = await Produto.create(produto);
    successResponse(res, novoProduto, 201);
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    
    if (error.message.includes('UNIQUE constraint failed')) {
      errorResponse(res, 400, 'Código do produto já existe');
    } else {
      errorResponse(res, 500, 'Erro interno do servidor');
    }
  }
});

// PUT /api/produtos/:id - Atualizar produto
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
      return errorResponse(res, 400, 'ID inválido');
    }

    // Verificar se produto existe
    const produtoExiste = await Produto.exists(id);
    if (!produtoExiste) {
      return errorResponse(res, 404, 'Produto não encontrado');
    }

    const produto = req.body;

    // Validação dos dados
    const errors = Produto.validate(produto);
    if (errors.length > 0) {
      return errorResponse(res, 400, errors.join(', '));
    }

    // Verificar se código já existe (se fornecido)
    if (produto.codigo) {
      const codigoExists = await Produto.codigoExists(produto.codigo, id);
      if (codigoExists) {
        return errorResponse(res, 400, 'Código do produto já existe');
      }
    }

    const resultado = await Produto.update(id, produto);
    
    if (resultado.updated === 0) {
      return errorResponse(res, 404, 'Produto não encontrado');
    }

    const produtoAtualizado = await Produto.getById(id);
    successResponse(res, produtoAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    
    if (error.message.includes('UNIQUE constraint failed')) {
      errorResponse(res, 400, 'Código do produto já existe');
    } else {
      errorResponse(res, 500, 'Erro interno do servidor');
    }
  }
});

// DELETE /api/produtos/:id - Deletar produto
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id <= 0) {
      return errorResponse(res, 400, 'ID inválido');
    }

    // Verificar se produto existe
    const produtoExiste = await Produto.exists(id);
    if (!produtoExiste) {
      return errorResponse(res, 404, 'Produto não encontrado');
    }

    const resultado = await Produto.delete(id);
    
    if (resultado.deleted === 0) {
      return errorResponse(res, 404, 'Produto não encontrado');
    }

    successResponse(res, { mensagem: 'Produto deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    errorResponse(res, 500, 'Erro interno do servidor');
  }
});

module.exports = router;
