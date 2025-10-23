const express= require('express');

const router = express.Router();

const conferenciaController= require("../controller/conferencias.controller");

router.post("/guardarConferencias", conferenciaController.guardar);
router.get("/listarConferencias", conferenciaController.listarTodos);
router.get("/buscarConferencias/:id", conferenciaController.conferenciaPorId);
router.delete("/eliminarConferencias/:id", conferenciaController.eliminarConferencia);
router.patch("/actualizarConferencias/:id", conferenciaController.actualizarConferencia);

module.exports= router;