// Конфигурация подключения к базе данных PostgreSQL
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'canteen_user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'canteen_db',
  password: process.env.DB_PASSWORD || 'canteen_password',
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;