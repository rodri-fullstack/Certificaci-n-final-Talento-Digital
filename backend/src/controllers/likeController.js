const pool = require("../config/db");

const reaccionarNoticia = async (req, res) => {
  try {
    const { noticia_id, tipo } = req.body;
    const usuario_id = req.usuario.id;

    if (!noticia_id || !tipo) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    if (tipo !== "like" && tipo !== "dislike") {
      return res.status(400).json({ error: "Tipo inválido" });
    }

    const existe = await pool.query(
      "SELECT * FROM likes WHERE usuario_id = $1 AND noticia_id = $2",
      [usuario_id, noticia_id]
    );

    if (existe.rows.length > 0) {
      const actualizado = await pool.query(
        `UPDATE likes
         SET tipo = $1, fecha_creacion = CURRENT_TIMESTAMP
         WHERE usuario_id = $2 AND noticia_id = $3
         RETURNING *`,
        [tipo, usuario_id, noticia_id]
      );

      return res.json(actualizado.rows[0]);
    }

    const nuevoLike = await pool.query(
      `INSERT INTO likes (usuario_id, noticia_id, tipo)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [usuario_id, noticia_id, tipo]
    );

    res.status(201).json(nuevoLike.rows[0]);
  } catch (error) {
    console.error("Error al reaccionar a noticia:", error);
    res.status(500).json({ error: "Error al registrar reacción" });
  }
};

const obtenerLikesPorNoticia = async (req, res) => {
  try {
    const { noticiaId } = req.params;

    const conteo = await pool.query(
      `
      SELECT
        COUNT(*) FILTER (WHERE tipo = 'like') AS total_likes,
        COUNT(*) FILTER (WHERE tipo = 'dislike') AS total_dislikes
      FROM likes
      WHERE noticia_id = $1
      `,
      [noticiaId]
    );

    const usuariosLike = await pool.query(
      `
      SELECT u.id, u.nombre, l.tipo
      FROM likes l
      INNER JOIN usuarios u ON l.usuario_id = u.id
      WHERE l.noticia_id = $1 AND l.tipo = 'like'
      ORDER BY u.nombre ASC
      `,
      [noticiaId]
    );

    res.json({
      likes: Number(conteo.rows[0].total_likes),
      dislikes: Number(conteo.rows[0].total_dislikes),
      usuariosLike: usuariosLike.rows,
    });
  } catch (error) {
    console.error("Error al obtener likes de noticia:", error);
    res.status(500).json({ error: "Error al obtener reacciones" });
  }
};

module.exports = {
  reaccionarNoticia,
  obtenerLikesPorNoticia,
};