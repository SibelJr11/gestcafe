import axiosInstance from './axiosIntance';

export const registrarAdelanto = async (adelanto) => {
  const { data } = await axiosInstance.post('/api/adelantos', adelanto);
  return data;
};

export const getHistorialAdelantosByEmpleado = async (idAsignacion) => {
  const { data } = await axiosInstance.get(
    `/api/adelantos/historial-adelantos/${idAsignacion}`
  );
  return data;
};