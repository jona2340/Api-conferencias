const express= require('express');

const router = express.Router();

const gruposController = require("../controller/grupos.musicales.controller");

router.post("/guardarGrupos", gruposController.guardar);
router.get("/listarGrupos", gruposController.listarTodos);
router.get("/buscarGrupos/:id", gruposController.grupoPorID);
router.delete("/eliminarGrupos/:id", gruposController.eliminargrupo);
router.patch("/actualizarGrupos/:id", gruposController.actualizargrupo);

module.exports= router;