const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/categoria.controllers");
const auth = require("../middlewares/auth");
const validar = require("../middlewares/validar");
const { categoriaSchema } = require("../schemas/categoria.schema");

router.get("/", ctrl.Listar);
router.get("/:id", ctrl.obtenerCategoria);
router.post("/", auth, validar(categoriaSchema), ctrl.crear);
//ELIMINAR
//ACTUALIZAR
module.exports = router;