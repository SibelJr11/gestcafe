import axiosInstance from './axiosIntance';

export const registrarSuscripcion = async (suscripcion) => {
  const { data } = await axiosInstance.post(
    '/api/suscripciones',
    suscripcion
  );
  return data;
};

export const editarSuscripcion = async (idSuscripcion, suscripcion) => {
  const { data } = await axiosInstance.put(
    `/api/suscripciones/editar/${idSuscripcion}`,
    suscripcion
  );
  return data;
};

export const registrarPagoSuscripcion = async (suscripcion) => {
  const { data } = await axiosInstance.post(
    '/api/pagos-suscripcion',
    suscripcion
  );
  return data;
};

export const getHistorialPagosSuscripcion = async (idSuscripcion) => {
  const { data } = await axiosInstance.get(
    `/api/pagos-suscripcion/historial/${idSuscripcion}`
  );
  return data;
};