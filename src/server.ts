import express from "express";
import router from "./router";
import db from "./config/db";
import colors from "colors";

async function connectionDB() {
  try {
    await db.authenticate();
    db.sync();
    console.log(colors.magenta("Conexion exitosa a la BD"));
  } catch (error) {
    console.log(error);
    console.log(colors.red.bold("Hubo un error al conectar la BD"));
  }
}

connectionDB();
//Instancia de Express
const server = express();

//Leer datoa
server.use(express.json());

server.use("/api/products", router);

export default server;
