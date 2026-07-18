import express from "express";
import path from "path";
import mongoose from "mongoose";
import telasRouter = require("./routes/telas");

const app = express();

// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/ApiTelas')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error al conectar:', err));

app.use(express.json());

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, "../public")));

app.use("/telas", telasRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});