const express= require('express');

const router = express.Router();

const culturalContorller= require("../controller/cultural.controller");

router.post("/guardarCultural", culturalContorller.guardar);
router.get("/listarCultural", culturalContorller.listarTodos);
router.get("/buscarCultural/:id", culturalContorller.culturalPorId);
router.delete("/eliminarCultural/:id", culturalContorller.eliminarCultural);
router.patch("/actualizarCultural/:id", culturalContorller.actualizarCultural);

module.exports= router;