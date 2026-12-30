const mysql = require('mysql2');
const myConn = require('express-myconnection');

// Las credenciales se suministran fuera del repositorio.
module.exports = myConn(
  mysql,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'db_backap',
    connectionLimit: 10,
    connectTimeout: 10000,
  },
  'pool',
);
