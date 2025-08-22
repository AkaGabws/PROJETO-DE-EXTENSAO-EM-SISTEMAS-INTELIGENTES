const db = require('../database');
const Produto = require('./Produto');

class Venda {
  // Buscar todas as vendas com dados do produto
  static getAll() {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT v.id, v.produto_id, p.nome as produto, p.preco, v.quantidade, 
                (p.preco * v.quantidade) as valor_total, v.data
         FROM vendas v 
         JOIN produtos p ON v.produto_id = p.id
         ORDER BY v.data DESC`,
        [],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  // Buscar venda por ID
  static getById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT v.id, v.produto_id, p.nome as produto, p.preco, v.quantidade, 
                (p.preco * v.quantidade) as valor_total, v.data
         FROM vendas v 
         JOIN produtos p ON v.produto_id = p.id
         WHERE v.id = ?`,
        [id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }

  // Criar nova venda
  static async create(venda) {
    return new Promise(async (resolve, reject) => {
      try {
        const { produto_id, quantidade } = venda;

        // Verificar se produto existe
        const produto = await Produto.getById(produto_id);
        if (!produto) {
          throw new Error("Produto não encontrado");
        }

        // Verificar se há estoque suficiente
        if (produto.estoque < quantidade) {
          throw new Error(`Estoque insuficiente. Disponível: ${produto.estoque}, Solicitado: ${quantidade}`);
        }

        // Inserir venda
        db.run(
          `INSERT INTO vendas (produto_id, quantidade) VALUES (?,?)`,
          [produto_id, quantidade],
          async function (err) {
            if (err) {
              reject(err);
              return;
            }

            try {
              // Atualizar estoque
              await Produto.updateEstoque(produto_id, quantidade);
              
                             // Buscar venda criada com dados do produto
               const vendaCriada = await Venda.getById(this.lastID);
              resolve(vendaCriada);
            } catch (error) {
              reject(error);
            }
          }.bind(this)
        );
      } catch (error) {
        reject(error);
      }
    });
  }

  // Buscar vendas por período
  static getByPeriodo(dataInicio, dataFim) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT v.id, v.produto_id, p.nome as produto, p.preco, v.quantidade, 
                (p.preco * v.quantidade) as valor_total, v.data
         FROM vendas v 
         JOIN produtos p ON v.produto_id = p.id
         WHERE v.data BETWEEN ? AND ?
         ORDER BY v.data DESC`,
        [dataInicio, dataFim],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  // Relatório de vendas por produto
  static getRelatorioPorProduto() {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT p.id, p.nome, p.preco,
                COUNT(v.id) as total_vendas,
                SUM(v.quantidade) as quantidade_vendida,
                SUM(p.preco * v.quantidade) as valor_total_vendido
         FROM produtos p
         LEFT JOIN vendas v ON p.id = v.produto_id
         GROUP BY p.id, p.nome, p.preco
         ORDER BY valor_total_vendido DESC`,
        [],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  // Validar dados da venda
  static validate(venda) {
    const errors = [];
    
    if (!venda.produto_id || venda.produto_id <= 0) {
      errors.push("ID do produto é obrigatório");
    }
    
    if (!venda.quantidade || venda.quantidade <= 0) {
      errors.push("Quantidade deve ser maior que zero");
    }
    
    return errors;
  }
}

module.exports = Venda;
