const mysql = require("mysql2");
const myConn = require("express-myconnection");

//Configuración de la base de datos local
const dbConfig = {
      host: "127.0.0.1",
      user: "root",
      password: "",
      database: "db_backap",
      port: 3306,
};

const dbConfig2 = {
   host: "metro.proxy.rlwy.net",
    user: "root",
    password: "eIiJTPIrPkbVCSCyCjgufuAWOBzjhqZw",
    database: "gestcafe",
    port: 48596,
};
module.exports = myConn(mysql, dbConfig2, "pool"); // Para usar en Express
