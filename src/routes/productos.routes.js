const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/productos.controllers");
const validar = require("../middlewares/validar");
const { productoSchema } = require("../schemas/producto.schema");
const auth = require("../middlewares/auth");
const permitir = require("../middlewares/permitir");

router.get("/", ctrl.listar);
router.get("/:id", ctrl.obtener);
router.post("/", auth, permitir("admin"), validar(productoSchema), ctrl.crear);
router.put("/:id", auth, permitir("admin"), validar(productoSchema), ctrl.actualizar);
router.patch("/:id", auth, permitir("admin"), validar(productoSchema.partial()), ctrl.actualizar);
router.delete("/:id", auth, permitir("admin"), ctrl.eliminar);

module.exports = router;
