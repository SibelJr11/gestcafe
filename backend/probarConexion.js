require('dotenv').config();

const mysql = require('mysql2/promise');

const probarConexion = async () => {
  try {
    const conexion = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 10000,
    });
await conexion.query('SELECT * from usuarios');
    console.log('Conexión exitosa a MySQL');

    await conexion.end();

  } catch (error) {
    console.error('Código:', error.code);
    console.error('Detalle:', error.message);
  }
};

probarConexion();