const API_URL = "http://localhost:3000/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    : {
        "Content-Type": "application/json",
      };
};

export const obtenerNoticias = async () => {
  const response = await fetch(`${API_URL}/noticias`);
  return await response.json();
};

export const obtenerNoticiaPorId = async (id) => {
  const response = await fetch(`${API_URL}/noticias/${id}`);
  return await response.json();
};

export const crearNoticia = async (noticia) => {
  const response = await fetch(`${API_URL}/noticias`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(noticia),
  });

  return await response.json();
};

export const registrarUsuario = async (usuario) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  });

  return await response.json();
};

export const loginUsuario = async (credenciales) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credenciales),
  });

  return await response.json();
};

export const crearComentario = async (comentario) => {
  const response = await fetch(`${API_URL}/comentarios`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(comentario),
  });

  return await response.json();
};

export const obtenerComentariosPorNoticia = async (noticiaId) => {
  const response = await fetch(`${API_URL}/comentarios/noticia/${noticiaId}`);
  return await response.json();
};

export const reaccionarNoticia = async (data) => {
  const response = await fetch(`${API_URL}/likes`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  return await response.json();
};

export const obtenerLikesPorNoticia = async (noticiaId) => {
  const response = await fetch(`${API_URL}/likes/noticia/${noticiaId}`);
  return await response.json();
};