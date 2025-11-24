import axios from 'axios';

// URL base do backend
const api = axios.create({
  baseURL: 'http://localhost:3000', // Substitua pelo endereço do seu backend
});

export const criarUsuario = async (dados) => {
  try {
    const response = await api.post('/auth/register', dados); // Rota do backend para criar usuário
    return response.data;
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    throw error;
  }
};

export const loginUsuario = async (dados) => {
  try {
    const response = await api.post('/auth/login', dados); // Rota do backend para login
    return response.data;
  } catch (error) {
    console.error('Erro ao realizar login:', error);
    throw error;
  }
};

export const marcarConsulta = async (dados) => {
  try {
    const response = await api.post('/consulta/solicitar', dados); // Rota do backend para marcar consulta
    return response.data;
  } catch (error) {
    console.error('Erro ao marcar consulta:', error);
    throw error;
  }
};

export const buscarConsultas = async (userId) => {
  try {
    const response = await api.get(`/consulta/minhas/${userId}`); // Rota do backend para buscar consultas
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar consultas:', error);
    throw error;
  }
};

export default api;