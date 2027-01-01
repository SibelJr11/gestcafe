import axiosInstance from './axiosIntance';

export const registrarUsuario = async (usuario) => {
  const { data } = await axiosInstance.post('/api/usuarios', usuario);
  return data;
};

export const loginUsuario = async (credenciales) => {
  const { data } = await axiosInstance.post(
    '/api/usuarios/login',
    credenciales
  );
  return data;
};

export const verificarUsuario = async (idUsuario) => {
  const { data } = await axiosInstance.get(
    `/api/usuarios/verificarUsuario/${idUsuario}`
  );
  return data;
};

export const getUsuarios = async () => {
  const { data } = await axiosInstance.get('/api/usuarios/');
  return data;
};

export const resetPasswordUsuario = async (idUsuario, usuario) => {
  const { data } = await axiosInstance.put(
    `/api/usuarios/reset-password/${idUsuario}`,
    usuario
  );
  return data;
};