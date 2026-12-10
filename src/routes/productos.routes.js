const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/productos.controllers");
const validar = require("../middlewares/validar");
const { productoSchema } = require("../schemas/producto.schema");
const auth = require("../middlewares/auth");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.obtener);
router.post("/", auth, validar(productoSchema), ctrl.crear);
router.put("/:id", auth, validar(productoSchema), ctrl.actualizar);
router.patch("/:id", auth, validar(productoSchema.partial()), ctrl.actualizar);
router.delete("/:id", auth, ctrl.eliminar);

module.exports = router;
