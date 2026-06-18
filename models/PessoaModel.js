/**
 * models/PessoaModel.js
 * Model responsável por todas as operações de banco de dados
 * relacionadas à tabela "pessoas".
 *
 * No padrão MVC, o Model cuida dos dados e regras de negócio
 * relacionadas ao armazenamento.
 */

const db = require('../database/db');

const PessoaModel = {

    /**
     * Retorna todas as pessoas cadastradas, ordenadas pelo nome.
     */
    listarTodas() {
        const stmt = db.prepare(`
            SELECT id, nome, documento, tipo_doc, criado_em
            FROM pessoas
            ORDER BY nome ASC
        `);
        return stmt.all();
    },

    /**
     * Busca uma pessoa pelo ID.
     * @param {number} id - ID da pessoa
     */
    buscarPorId(id) {
        const stmt = db.prepare(`
            SELECT id, nome, documento, tipo_doc, criado_em
            FROM pessoas
            WHERE id = ?
        `);
        return stmt.get(id);
    },

    /**
     * Busca uma pessoa pelo documento (CPF ou RG).
     * @param {string} documento - Número do documento
     */
    buscarPorDocumento(documento) {
        const stmt = db.prepare(`
            SELECT id, nome, documento, tipo_doc, criado_em
            FROM pessoas
            WHERE documento = ?
        `);
        return stmt.get(documento);
    },

    /**
     * Cadastra uma nova pessoa.
     * @param {object} dados - { nome, documento, tipo_doc }
     * @returns {object} Pessoa recém-criada
     */
    criar(dados) {
        const stmt = db.prepare(`
            INSERT INTO pessoas (nome, documento, tipo_doc)
            VALUES (@nome, @documento, @tipo_doc)
        `);
        const resultado = stmt.run(dados);
        return this.buscarPorId(resultado.lastInsertRowid);
    },

    /**
     * Atualiza os dados de uma pessoa existente.
     * @param {number} id    - ID da pessoa
     * @param {object} dados - { nome, documento, tipo_doc }
     */
    atualizar(id, dados) {
        const stmt = db.prepare(`
            UPDATE pessoas
            SET nome = @nome, documento = @documento, tipo_doc = @tipo_doc
            WHERE id = @id
        `);
        stmt.run({ ...dados, id });
        return this.buscarPorId(id);
    },

    /**
     * Remove uma pessoa pelo ID.
     * @param {number} id - ID da pessoa
     */
    remover(id) {
        const stmt = db.prepare('DELETE FROM pessoas WHERE id = ?');
        return stmt.run(id);
    },

    /**
     * Busca pessoas pelo nome (busca parcial, case-insensitive).
     * @param {string} termo - Texto a pesquisar no nome
     */
    buscarPorNome(termo) {
        const stmt = db.prepare(`
            SELECT id, nome, documento, tipo_doc, criado_em
            FROM pessoas
            WHERE nome LIKE ?
            ORDER BY nome ASC
        `);
        return stmt.all(`%${termo}%`);
    }

};

module.exports = PessoaModel;
