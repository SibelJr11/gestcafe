const mysql = require('mysql2');
const myConn = require('express-myconnection');

// Las credenciales se suministran fuera del repositorio.
module.exports = myConn(
  mysql,
  {
    host: 'db.fr-roub1.bengt.wasmernet.com',
    port: 20184,
    user: 'user_4bf1ba0d',
    password: 'pw_YaQUmvdGjlNH1LfexDihmdZfPNtnx5Q0',
    database: 'gestcafe',
    connectionLimit: 10,
    connectTimeout: 10000,
  },
  'pool',
);


