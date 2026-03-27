const express = require("express");
const router = express.Router();
const {
  crearComentario,
  obtenerComentariosPorNoticia,
} = require("../controllers/comentarioController");
const verifyToken = require("../middlewares/verifyToken");

router.post("/", verifyToken, crearComentario);
router.get("/noticia/:noticiaId", obtenerComentariosPorNoticia);

module.exports = router;