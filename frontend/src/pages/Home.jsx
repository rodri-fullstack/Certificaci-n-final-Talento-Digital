import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerNoticias } from "../services/api";

const Home = () => {
  const [noticias, setNoticias] = useState([]);
  const [categoria, setCategoria] = useState("");
  const [orden, setOrden] = useState("desc");

  useEffect(() => {
    cargarNoticias();
  }, []);

  const cargarNoticias = async () => {
    const data = await obtenerNoticias();
    setNoticias(data);
  };

  const noticiasFiltradas = categoria
    ? noticias.filter((n) => n.categoria === categoria)
    : noticias;

  const noticiasOrdenadas = [...noticiasFiltradas].sort((a, b) => {
    if (orden === "asc") {
      return new Date(a.fecha_creacion) - new Date(b.fecha_creacion);
    }
    return new Date(b.fecha_creacion) - new Date(a.fecha_creacion);
  });

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Blog de Noticias</h1>

      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <label className="form-label">Filtrar por categoría</label>
          <select
            className="form-select"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="Tecnología">Tecnología</option>
            <option value="Deportes">Deportes</option>
            <option value="Política">Política</option>
            <option value="Cultura">Cultura</option>
            <option value="Economía">Economía</option>
          </select>
        </div>

        <div className="col-md-6 mb-2">
          <label className="form-label">Ordenar por fecha</label>
          <select
            className="form-select"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="desc">Más recientes</option>
            <option value="asc">Más antiguas</option>
          </select>
        </div>
      </div>

      <div className="row">
        {noticiasOrdenadas.map((noticia) => (
          <div className="col-md-6 col-lg-4 mb-4" key={noticia.id}>
            <div className="card h-100 shadow-sm">
              {noticia.imagen && (
                <img
                  src={noticia.imagen}
                  alt={noticia.titulo}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                />
              )}

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{noticia.titulo}</h5>

                <p className="card-text">
                  {noticia.contenido.length > 120
                    ? noticia.contenido.substring(0, 120) + "..."
                    : noticia.contenido}
                </p>

                <p className="text-muted mb-1">
                  <strong>Categoría:</strong> {noticia.categoria}
                </p>

                <p className="text-muted mb-1">
                  <strong>Autor:</strong> {noticia.autor}
                </p>

                <p className="text-muted">
                  <strong>Fecha:</strong>{" "}
                  {new Date(noticia.fecha_creacion).toLocaleString()}
                </p>

                <Link
                  to={`/noticias/${noticia.id}`}
                  className="btn btn-primary mt-auto"
                >
                  Ver detalle
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;