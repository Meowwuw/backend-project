const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/categoria.controllers");
const auth = require("../middlewares/auth");
const validar = require("../middlewares/validar");

router.get("/", ctrl.Listar);
router.get("/:id", ctrl.obtenerCategoria);
//CREAR
//ELIMINAR
//ACTUALIZAR
module.exports = router;