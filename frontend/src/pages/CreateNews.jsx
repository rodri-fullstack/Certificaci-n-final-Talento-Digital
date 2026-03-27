import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearNoticia } from "../services/api";

const CreateNews = () => {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    titulo: "",
    contenido: "",
    categoria: "",
    imagen: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      setMensaje("Debes iniciar sesión para crear una noticia");
      return;
    }

    const respuesta = await crearNoticia(formulario);

    if (respuesta.error) {
      setMensaje(respuesta.error);
      return;
    }

    setMensaje("Noticia creada correctamente");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Crear Noticia</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            type="text"
            className="form-control"
            name="titulo"
            value={formulario.titulo}
            onChange={handleChange}
            maxLength="60"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contenido</label>
          <textarea
            className="form-control"
            name="contenido"
            value={formulario.contenido}
            onChange={handleChange}
            rows="6"
            maxLength="4000"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Categoría</label>
          <select
            className="form-select"
            name="categoria"
            value={formulario.categoria}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona una categoría</option>
            <option value="Tecnología">Tecnología</option>
            <option value="Deportes">Deportes</option>
            <option value="Política">Política</option>
            <option value="Cultura">Cultura</option>
            <option value="Economía">Economía</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Imagen (URL)</label>
          <input
            type="text"
            className="form-control"
            name="imagen"
            value={formulario.imagen}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Publicar noticia
        </button>
      </form>
    </div>
  );
};

export default CreateNews;