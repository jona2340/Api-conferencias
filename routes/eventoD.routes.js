const express= require('express');

const router = express.Router();

const eventoContorller= require("../controller/eventosD.controller");

router.post("/guardarEvento", eventoContorller.guardar);
router.get("/listarEvento", eventoContorller.listarTodos);
router.get("/buscarEvento/:id", eventoContorller.eventosDPorId);
router.delete("/eliminarEvento/:id", eventoContorller.eliminarEventosD);
router.patch("/actualizarEvento/:id", eventoContorller.actualizarEventosD);

module.exports= router;