// src/db.js
const { Pool } = require('pg');
require('dotenv').config();

const {
  DB_HOST = 'localhost',
  DB_PORT = '5432',
  DB_USER = 'test',
  DB_PASS = 'test',
  DB_NAME = 'testdb',
} = process.env;

const pool = new Pool({
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
});

module.exports = { pool };
