const express= require('express');

const router = express.Router();

const conciertoContorller= require("../controller/concierto.controller");

router.post("/guardarConcieto", conciertoContorller.guardar);
router.get("/listarConcierto", conciertoContorller.listarTodos);
router.get("/buscarConcierto/:id", conciertoContorller.conciertoPorId);
router.delete("/eliminarConcierto/:id", conciertoContorller.eliminarConcierto);
router.patch("/actualizarConcierto/:id", conciertoContorller.actualizarConcierto);

module.exports= router;