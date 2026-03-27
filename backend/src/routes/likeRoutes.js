const express = require("express");
const router = express.Router();
const {
  reaccionarNoticia,
  obtenerLikesPorNoticia,
} = require("../controllers/likeController");
const verifyToken = require("../middlewares/verifyToken");

router.post("/", verifyToken, reaccionarNoticia);
router.get("/noticia/:noticiaId", obtenerLikesPorNoticia);

module.exports = router;