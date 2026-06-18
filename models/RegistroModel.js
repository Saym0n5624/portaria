/**
 * models/RegistroModel.js
 * Model responsável por todas as operações de banco de dados
 * relacionadas à tabela "registros" (entradas e saídas).
 *
 * Também contém as regras de negócio de validação:
 *  - Não pode entrar duas vezes seguidas
 *  - Não pode sair sem ter entrado
 *  - Não pode sair duas vezes seguidas
 */

const db = require('../database/db');

const RegistroModel = {

    /**
     * Retorna todos os registros com o nome da pessoa,
     * ordenados do mais recente para o mais antigo.
     */
    listarTodos() {
        const stmt = db.prepare(`
            SELECT
                r.id,
                r.pessoa_id,
                p.nome        AS pessoa_nome,
                p.documento   AS pessoa_documento,
                r.tipo,
                r.data_hora,
                r.observacao
            FROM registros r
            JOIN pessoas p ON p.id = r.pessoa_id
            ORDER BY r.data_hora DESC
        `);
        return stmt.all();
    },

    /**
     * Retorna os registros de uma pessoa específica,
     * ordenados do mais recente para o mais antigo.
     * @param {number} pessoaId - ID da pessoa
     */
    listarPorPessoa(pessoaId) {
        const stmt = db.prepare(`
            SELECT
                r.id,
                r.pessoa_id,
                p.nome        AS pessoa_nome,
                p.documento   AS pessoa_documento,
                r.tipo,
                r.data_hora,
                r.observacao
            FROM registros r
            JOIN pessoas p ON p.id = r.pessoa_id
            WHERE r.pessoa_id = ?
            ORDER BY r.data_hora DESC
        `);
        return stmt.all(pessoaId);
    },

    /**
     * Retorna o último registro de uma pessoa (o mais recente).
     * Usado para validar as regras de negócio.
     * @param {number} pessoaId - ID da pessoa
     */
    ultimoRegistro(pessoaId) {
        const stmt = db.prepare(`
            SELECT id, tipo, data_hora
            FROM registros
            WHERE pessoa_id = ?
            ORDER BY data_hora DESC
            LIMIT 1
        `);
        return stmt.get(pessoaId);
    },

    /**
     * Registra uma ENTRADA para a pessoa.
     * Valida as regras de negócio antes de inserir.
     *
     * Regras:
     *  - Não pode entrar se o último registro também foi ENTRADA
     *
     * @param {number} pessoaId   - ID da pessoa
     * @param {string} observacao - Observação opcional
     * @returns {object} { sucesso, mensagem, registro? }
     */
    registrarEntrada(pessoaId, observacao = null) {
        const ultimo = this.ultimoRegistro(pessoaId);

        // Regra: não pode entrar duas vezes seguidas
        if (ultimo && ultimo.tipo === 'ENTRADA') {
            return {
                sucesso: false,
                mensagem: 'Esta pessoa já está dentro das dependências. Registre a saída antes de uma nova entrada.'
            };
        }

        const stmt = db.prepare(`
            INSERT INTO registros (pessoa_id, tipo, observacao)
            VALUES (?, 'ENTRADA', ?)
        `);
        const resultado = stmt.run(pessoaId, observacao);

        return {
            sucesso: true,
            mensagem: 'Entrada registrada com sucesso.',
            id: resultado.lastInsertRowid
        };
    },

    /**
     * Registra uma SAÍDA para a pessoa.
     * Valida as regras de negócio antes de inserir.
     *
     * Regras:
     *  - Não pode sair se nunca entrou
     *  - Não pode sair duas vezes seguidas
     *
     * @param {number} pessoaId   - ID da pessoa
     * @param {string} observacao - Observação opcional
     * @returns {object} { sucesso, mensagem, registro? }
     */
    registrarSaida(pessoaId, observacao = null) {
        const ultimo = this.ultimoRegistro(pessoaId);

        // Regra: não pode sair sem ter entrado
        if (!ultimo) {
            return {
                sucesso: false,
                mensagem: 'Esta pessoa não possui nenhum registro de entrada. Registre a entrada primeiro.'
            };
        }

        // Regra: não pode sair duas vezes seguidas
        if (ultimo.tipo === 'SAIDA') {
            return {
                sucesso: false,
                mensagem: 'Esta pessoa já está fora das dependências. Registre a entrada antes de uma nova saída.'
            };
        }

        const stmt = db.prepare(`
            INSERT INTO registros (pessoa_id, tipo, observacao)
            VALUES (?, 'SAIDA', ?)
        `);
        const resultado = stmt.run(pessoaId, observacao);

        return {
            sucesso: true,
            mensagem: 'Saída registrada com sucesso.',
            id: resultado.lastInsertRowid
        };
    },

    /**
     * Retorna o status atual de cada pessoa (dentro ou fora).
     * Útil para a tela de entrada/saída.
     */
    statusAtualPessoas() {
        const stmt = db.prepare(`
            SELECT
                p.id,
                p.nome,
                p.documento,
                p.tipo_doc,
                r.tipo        AS ultimo_tipo,
                r.data_hora   AS ultima_data_hora
            FROM pessoas p
            LEFT JOIN registros r ON r.id = (
                SELECT id FROM registros
                WHERE pessoa_id = p.id
                ORDER BY data_hora DESC
                LIMIT 1
            )
            ORDER BY p.nome ASC
        `);
        return stmt.all();
    },

    /**
     * Retorna estatísticas gerais do sistema.
     */
    estatisticas() {
        const totalPessoas   = db.prepare('SELECT COUNT(*) AS total FROM pessoas').get();
        const totalRegistros = db.prepare('SELECT COUNT(*) AS total FROM registros').get();
        const dentroAgora    = db.prepare(`
            SELECT COUNT(*) AS total FROM (
                SELECT pessoa_id, tipo
                FROM registros r1
                WHERE id = (
                    SELECT id FROM registros r2
                    WHERE r2.pessoa_id = r1.pessoa_id
                    ORDER BY data_hora DESC LIMIT 1
                )
                AND tipo = 'ENTRADA'
            )
        `).get();

        return {
            totalPessoas:   totalPessoas.total,
            totalRegistros: totalRegistros.total,
            dentroAgora:    dentroAgora.total
        };
    }

};

module.exports = RegistroModel;
