import axiosInstance from './axiosIntance';

export const registrarAsignacion = async (asignacion) => {
  const { data } = await axiosInstance.post('/api/asignaciones', asignacion);
  return data;
};

export const recuperarEmpleadosAsignados = async (idFinca) => {
  const { data } = await axiosInstance.get(`/api/asignaciones/${idFinca}`);
  return data;
};