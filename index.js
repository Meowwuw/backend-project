require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi");
const productosRoutes = require("./src/routes/productos.routes");
const authRoutes = require("./src/routes/auth.routes");
const categoriasRoutes = require("./src/routes/categoria.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));
app.use("/api/productos", productosRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriasRoutes);

app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde mi API" });
});

app.listen(PORT, () => console.log("API lista"));