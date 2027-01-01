import axiosInstance from './axiosIntance';

export const registrarKilos = async (jornal) => {
  const { data } = await axiosInstance.post('/api/jornales', jornal);
  return data;
};

export const getHistorialKilosByEmpleado = async (idAsignacion) => {
  const { data } = await axiosInstance.get(`/api/jornales/historial-kilos/${idAsignacion}`);
  return data;
};
