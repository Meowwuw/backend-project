const router = express.Router();

const ctrl = require("../controllers/productos.controllers");
const auth = require("../middlewares/auth");
const validar = require("../middlewares/validar");

router.get("/", ctrl.Listar);
router.get("/:id", ctrl.obtenerProducto);
//CREAR
//ELIMINAR
//ACTUALIZAR
module.exports = router;