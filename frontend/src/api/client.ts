import axios from "axios";

// URL base da API. Configurável via .env do Vite (VITE_API_URL); cai para
// localhost:3333 em desenvolvimento se a variável não estiver definida.
const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:3333/api";

export const api = axios.create({ baseURL });

// Injeta o token JWT salvo no localStorage em toda requisição.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("gym-tracker:token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se o token expirar/for inválido, o backend responde 401 — nesse caso,
// limpamos a sessão local e mandamos o usuário de volta para o login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("gym-tracker:token");
      localStorage.removeItem("gym-tracker:user");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Extrai uma mensagem de erro amigável de uma resposta de erro do axios.
export function getErrorMessage(error: unknown, fallback = "Algo deu errado. Tente novamente."): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return fallback;
}
