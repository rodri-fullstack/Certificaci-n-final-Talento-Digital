const pool = require("../config/db");

const crearComentario = async (req, res) => {
  try {
    const { contenido, noticia_id } = req.body;
    const usuario_id = req.usuario.id;

    if (!contenido || !noticia_id) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const query = `
      INSERT INTO comentarios (contenido, usuario_id, noticia_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [contenido, usuario_id, noticia_id];

    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear comentario:", error);
    res.status(500).json({ error: "Error al crear comentario" });
  }
};

const obtenerComentariosPorNoticia = async (req, res) => {
  const { noticiaId } = req.params;

  try {
    const result = await pool.query(
      `SELECT comentarios.*, usuarios.nombre AS autor
       FROM comentarios
       INNER JOIN usuarios ON comentarios.usuario_id = usuarios.id
       WHERE comentarios.noticia_id = $1
       ORDER BY comentarios.fecha_creacion DESC`,
      [noticiaId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("ERROR OBTENER COMENTARIOS:", error);
    res.status(500).json({
      mensaje: "Error al obtener comentarios",
      error: error.message,
    });
  }
};

module.exports = {
  crearComentario,
  obtenerComentariosPorNoticia,
};