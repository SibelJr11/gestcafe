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
   host: "db.fr-roub1.bengt.wasmernet.com",
    user: "user_a4446b41",
    password: "pw_5nDADFEgjxp7j8NnDepbRI4o4SY2qreL",
    database: "gestcafe",
    port: 20184,
};
module.exports = myConn(mysql, dbConfig2, "pool"); // Para usar en Express
