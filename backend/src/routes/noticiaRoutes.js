const express = require("express");
const router = express.Router();
const {
  crearNoticia,
  obtenerNoticias,
  obtenerNoticiaPorId,
} = require("../controllers/noticiaController");
const verifyToken = require("../middlewares/verifyToken");

router.post("/", verifyToken, crearNoticia);
router.get("/", obtenerNoticias);
router.get("/:id", obtenerNoticiaPorId);

module.exports = router;