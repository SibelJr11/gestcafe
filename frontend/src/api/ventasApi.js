import axiosInstance from './axiosIntance';

export const registrarVenta = async (venta) => {
  const { data } = await axiosInstance.post('/api/ventas', venta);
  return data;
};

export const traerVentas = async (idFinca) => {
  const { data } = await axiosInstance.get(`/api/ventas/${idFinca}`);
  return data;
};

export const getInfoVentasCafeSeco = async (idFinca, anio) => {
  const { data } = await axiosInstance.get(`/api/ventas/cafe-seco/${idFinca}/${anio}`);
  return data;
};

export const getInfoVentasCafeVerde = async (idFinca, anio) => {
  const { data } = await axiosInstance.get(`/api/ventas/cafe-verde/${idFinca}/${anio}`);
  return data;
};

export const getInfoVentasPasilla = async (idFinca, anio) => {
  const { data } = await axiosInstance.get(`/api/ventas/pasilla/${idFinca}/${anio}`);
  return data;
};

export const editarVenta = async (idVenta, venta) => {
  const { data } = await axiosInstance.put(`/api/ventas/editar/${idVenta}`, venta);
  return data;
};
