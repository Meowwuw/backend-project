const express = require("express");
const router = express.Router();

const authCtrl = require("../controllers/auth.controllers");
const loginCtrl = require("../controllers/login.controller");
const validar = require("../middlewares/validar");
const { registroSchema, loginSchema } = require("../schemas/auth.schemas");
const auth = require("../middlewares/auth");

router.post("/register", validar(registroSchema), authCtrl.registrar);
router.post("/login", validar(loginSchema), loginCtrl.login);
router.get("/perfil", auth, authCtrl.perfil);

module.exports = router;