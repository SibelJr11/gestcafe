import axiosInstance from './axiosIntance';

export const registrarNuevaSemana = async (semana) => {
  const { data } = await axiosInstance.post('/api/semanas', semana);
  return data;
};

export const traerUltimoIdSemana = async (idFinca) => {
  const { data } = await axiosInstance.get(`/api/semanas/${idFinca}`);
  return data;
};

export const finalizarSemana = async (idSemana) => {
  const { data } = await axiosInstance.put(`/api/semanas/${idSemana}`);
  return data;
};