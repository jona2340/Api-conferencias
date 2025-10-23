const express= require('express');

const router = express.Router();

const ponentesController = require("../controller/ponentes.controller");

router.post("/guardarPonentes", ponentesController.guardar);
router.get("/listarPonentes", ponentesController.listarTodos);
router.get("/buscarPonentes/:id", ponentesController.ponentePorId);
router.delete("/eliminarPonentes/:id", ponentesController.eliminarPonente);
router.patch("/actualizarPonentes/:id", ponentesController.actualizarPonente);

module.exports= router;