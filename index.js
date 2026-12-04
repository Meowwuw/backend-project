require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi");
const productosController = require("./src/controllers/productos.controllers");
const { validar } = require("./src/middlewares/validar");
const { productoSchema } = require("./src/schemas/producto.schema");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));
//POST
app.post("/api/productos", validar(productoSchema), productosController.crear);
app.put("/api/productos/:id", validar(productoSchema), productosController.actualizar);
app.delete("/api/productos/:id", productosController.eliminar);

app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde mi API" });
});
// Nivel 1
app.get("/api/yo", (req, res) => {
  res.json({ nombre: "Juan Pérez", carrera: "Desarrollo de Software" });
});
// Nivel 2
app.get("/api/edad/:anio", (req, res) => {
  const anio = Number(req.params.anio);
  const anioActual = new Date().getFullYear();

  if (!Number.isInteger(anio) || anio < 1900 || anio > anioActual) {
    return res
      .status(400)
      .json({ error: `El año debe estar entre 1900 y ${anioActual}` });
  }

  res.json({ anioNacimiento: anio, anioActual, edad: anioActual - anio });
});

app.listen(PORT, () => console.log("API lista"));