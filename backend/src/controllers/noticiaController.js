const pool = require("../config/db");

const crearNoticia = async (req, res) => {
  try {
    const { titulo, contenido, categoria, imagen } = req.body;
    const usuario_id = req.usuario.id;

    if (!titulo || !contenido || !categoria) {
      return res.status(400).json({
        error: "Faltan campos obligatorios",
      });
    }

    if (titulo.length > 60) {
      return res.status(400).json({
        error: "El título no puede superar los 60 caracteres",
      });
    }

    if (contenido.length > 4000) {
      return res.status(400).json({
        error: "El contenido no puede superar los 4000 caracteres",
      });
    }

    const query = `
      INSERT INTO noticias (titulo, contenido, categoria, usuario_id, imagen)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;

    const values = [titulo, contenido, categoria, usuario_id, imagen || null];

    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear noticia:", error);
    res.status(500).json({ error: "Error al crear noticia" });
  }
};
const obtenerNoticias = async (req, res) => {
  try {
    const query = `
      SELECT 
        n.id,
        n.titulo,
        n.contenido,
        n.categoria,
        n.fecha_creacion,
        n.usuario_id,
        n.imagen,
        u.nombre AS autor
      FROM noticias n
      INNER JOIN usuarios u ON n.usuario_id = u.id
      ORDER BY n.fecha_creacion DESC;
    `;

    const result = await pool.query(query);

    res.json(result.rows);
  } catch (error) {
    console.error("Error al obtener noticias:", error);
    res.status(500).json({ error: "Error al obtener noticias" });
  }
};

const obtenerNoticiaPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      SELECT 
        n.id,
        n.titulo,
        n.contenido,
        n.categoria,
        n.fecha_creacion,
        n.usuario_id,
        n.imagen,
        u.nombre AS autor
      FROM noticias n
      INNER JOIN usuarios u ON n.usuario_id = u.id
      WHERE n.id = $1;
    `;

    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Noticia no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error al obtener noticia:", error);
    res.status(500).json({ error: "Error al obtener la noticia" });
  }
};

module.exports = {
  crearNoticia,
  obtenerNoticias,
  obtenerNoticiaPorId,
};