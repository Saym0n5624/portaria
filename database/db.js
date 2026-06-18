/**
 * database/db.js
 * Módulo responsável pela conexão com o banco de dados SQLite.
 * Utiliza a biblioteca better-sqlite3 (síncrona e simples).
 */

const Database = require('better-sqlite3');
const path     = require('path');
const fs       = require('fs');

// Caminho do arquivo do banco de dados
const DB_PATH = path.join(__dirname, 'portaria.db');

// Caminho do script SQL de criação das tabelas
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

// Abre (ou cria) o arquivo do banco de dados
const db = new Database(DB_PATH);

// Ativa suporte a chaves estrangeiras no SQLite (desativado por padrão)
db.pragma('foreign_keys = ON');

// Ativa o modo WAL para melhor desempenho em leituras/escritas simultâneas
db.pragma('journal_mode = WAL');

// Lê e executa o script SQL para criar as tabelas (se ainda não existirem)
const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
db.exec(schema);

console.log(`Banco de dados conectado: ${DB_PATH}`);

module.exports = db;
