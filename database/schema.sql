-- ============================================================
-- Sistema de Controle de Portaria
-- Script de criação do banco de dados SQLite
-- ============================================================

-- Tabela de pessoas cadastradas na portaria
CREATE TABLE IF NOT EXISTS pessoas (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,  -- Identificador único
    nome      TEXT    NOT NULL,                   -- Nome completo da pessoa
    documento TEXT    NOT NULL UNIQUE,            -- CPF ou RG (único por pessoa)
    tipo_doc  TEXT    NOT NULL DEFAULT 'CPF',     -- Tipo do documento: 'CPF' ou 'RG'
    criado_em TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))  -- Data de cadastro
);

-- Tabela de registros de entrada e saída
CREATE TABLE IF NOT EXISTS registros (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,  -- Identificador único do registro
    pessoa_id  INTEGER NOT NULL,                   -- Referência à pessoa
    tipo       TEXT    NOT NULL,                   -- 'ENTRADA' ou 'SAIDA'
    data_hora  TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),  -- Data e hora automáticas
    observacao TEXT,                               -- Campo opcional para observações

    -- Chave estrangeira: cada registro pertence a uma pessoa
    FOREIGN KEY (pessoa_id) REFERENCES pessoas(id) ON DELETE CASCADE
);

-- Índice para acelerar buscas por pessoa nos registros
CREATE INDEX IF NOT EXISTS idx_registros_pessoa ON registros(pessoa_id);

-- Índice para ordenar registros por data/hora
CREATE INDEX IF NOT EXISTS idx_registros_data ON registros(data_hora);
