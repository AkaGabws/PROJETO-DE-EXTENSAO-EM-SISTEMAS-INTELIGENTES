const db = require('../database');

class Produto {
  // Buscar todos os produtos
  static getAll() {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM produtos ORDER BY nome", [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Buscar produto por ID
  static getById(id) {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM produtos WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  // Criar novo produto
  static create(produto) {
    return new Promise((resolve, reject) => {
      const { codigo, nome, descricao, preco, estoque } = produto;
      
      db.run(
        `INSERT INTO produtos (codigo, nome, descricao, preco, estoque) VALUES (?,?,?,?,?)`,
        [codigo, nome, descricao, preco, estoque],
        function (err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...produto });
        }
      );
    });
  }

  // Atualizar produto
  static update(id, produto) {
    return new Promise((resolve, reject) => {
      const { codigo, nome, descricao, preco, estoque } = produto;
      
      db.run(
        `UPDATE produtos SET codigo=?, nome=?, descricao=?, preco=?, estoque=? WHERE id=?`,
        [codigo, nome, descricao, preco, estoque, id],
        function (err) {
          if (err) reject(err);
          else resolve({ updated: this.changes });
        }
      );
    });
  }

  // Deletar produto
  static delete(id) {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM produtos WHERE id=?`, [id], function (err) {
        if (err) reject(err);
        else resolve({ deleted: this.changes });
      });
    });
  }

  // Atualizar estoque (usado nas vendas)
  static updateEstoque(id, quantidade) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE produtos SET estoque = estoque - ? WHERE id=?`,
        [quantidade, id],
        function (err) {
          if (err) reject(err);
          else resolve({ updated: this.changes });
        }
      );
    });
  }

  // Verificar se produto existe
  static exists(id) {
    return new Promise((resolve, reject) => {
      db.get("SELECT id FROM produtos WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(!!row);
      });
    });
  }

  // Verificar se código já existe
  static codigoExists(codigo, excludeId = null) {
    return new Promise((resolve, reject) => {
      let query = "SELECT id FROM produtos WHERE codigo = ?";
      let params = [codigo];
      
      if (excludeId) {
        query += " AND id != ?";
        params.push(excludeId);
      }
      
      db.get(query, params, (err, row) => {
        if (err) reject(err);
        else resolve(!!row);
      });
    });
  }

  // Validar dados do produto
  static validate(produto) {
    const errors = [];
    
    if (!produto.nome || produto.nome.trim().length === 0) {
      errors.push("Nome do produto é obrigatório");
    }
    
    if (!produto.preco || produto.preco <= 0) {
      errors.push("Preço deve ser maior que zero");
    }
    
    if (produto.estoque < 0) {
      errors.push("Estoque não pode ser negativo");
    }
    
    return errors;
  }
}

module.exports = Produto;
