import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  obtenerNoticiaPorId,
  obtenerComentariosPorNoticia,
  crearComentario,
  reaccionarNoticia,
  obtenerLikesPorNoticia,
} from "../services/api";

const NewsDetail = () => {
  const { id } = useParams();

  const [noticia, setNoticia] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [contenidoComentario, setContenidoComentario] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [usuariosLike, setUsuariosLike] = useState([]);

  useEffect(() => {
    cargarDetalle();
    cargarComentarios();
    cargarReacciones();
  }, [id]);

  const cargarDetalle = async () => {
    const data = await obtenerNoticiaPorId(id);
    setNoticia(data);
  };

  const cargarComentarios = async () => {
    const data = await obtenerComentariosPorNoticia(id);
    setComentarios(data);
  };

  const cargarReacciones = async () => {
    const data = await obtenerLikesPorNoticia(id);
    setLikes(data.likes || 0);
    setDislikes(data.dislikes || 0);
    setUsuariosLike(data.usuariosLike || []);
  };

  const handleSubmitComentario = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setMensaje("Debes iniciar sesión para comentar");
      return;
    }

    const respuesta = await crearComentario({
      contenido: contenidoComentario,
      noticia_id: Number(id),
    });

    if (respuesta.error) {
      setMensaje(respuesta.error);
      return;
    }

    setContenidoComentario("");
    setMensaje("Comentario agregado correctamente");
    cargarComentarios();
  };

  const handleReaccion = async (tipo) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMensaje("Debes iniciar sesión para reaccionar");
      return;
    }

    const respuesta = await reaccionarNoticia({
      noticia_id: Number(id),
      tipo,
    });

    if (respuesta.error) {
      setMensaje(respuesta.error);
      return;
    }

    cargarReacciones();
  };

  if (!noticia) {
    return <div className="container mt-4">Cargando noticia...</div>;
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h2 className="mb-3">{noticia.titulo}</h2>

        {noticia.imagen && (
          <img
            src={noticia.imagen}
            alt={noticia.titulo}
            className="img-fluid rounded mb-3"
            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
          />
        )}

        <p className="text-muted mb-1">
          <strong>Categoría:</strong> {noticia.categoria}
        </p>

        <p className="text-muted mb-1">
          <strong>Autor:</strong> {noticia.autor}
        </p>

        <p className="text-muted mb-3">
          <strong>Fecha:</strong>{" "}
          {new Date(noticia.fecha_creacion).toLocaleString()}
        </p>

        <p>{noticia.contenido}</p>

        <hr />

        <div className="d-flex gap-2 flex-wrap mb-3">
          <button
            className="btn btn-outline-success"
            onClick={() => handleReaccion("like")}
          >
            👍 Like
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={() => handleReaccion("dislike")}
          >
            👎 Dislike
          </button>
        </div>

        <p className="mb-1">
          <strong>Likes:</strong> {likes}
        </p>
        <p className="mb-3">
          <strong>Dislikes:</strong> {dislikes}
        </p>

        <div>
          <strong>Usuarios que dieron like:</strong>
          {usuariosLike.length === 0 ? (
            <p className="mt-2 mb-0">Nadie ha dado like todavía.</p>
          ) : (
            <ul className="mt-2">
              {usuariosLike.map((usuario) => (
                <li key={usuario.id}>{usuario.nombre}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-4">
        <h4>Comentarios</h4>

        {mensaje && <div className="alert alert-info">{mensaje}</div>}

        <form onSubmit={handleSubmitComentario} className="mb-4">
          <textarea
            className="form-control mb-2"
            rows="3"
            placeholder="Escribe tu comentario"
            value={contenidoComentario}
            onChange={(e) => setContenidoComentario(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            Comentar
          </button>
        </form>

        {comentarios.length === 0 ? (
          <p>No hay comentarios todavía.</p>
        ) : (
          comentarios.map((comentario) => (
            <div key={comentario.id} className="card mb-2 p-3">
              <p className="mb-1">{comentario.contenido}</p>
              <small className="text-muted">
                {comentario.nombre ? `${comentario.nombre} - ` : ""}
                {new Date(comentario.fecha_creacion).toLocaleString()}
              </small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NewsDetail;