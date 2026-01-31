import express from "express";
import { prisma } from "./src/services/index.js";

const app = express();
 
// Middleware para parsear o corpo da requisição como JSON
app.use(express.json());

// Rota para teste
app.get("/", (req, res) => {
    res.send("Olá, mundo!")
});

app.get("/motoristas", async (req, res) => {
    res.json( await prisma.motoristas.findMany() )
});

app.listen(8000, () => {
    console.log("Servidor on: http://localhost:8000");
});