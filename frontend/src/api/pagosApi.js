import axiosInstance from './axiosIntance';

export const registrarPago = async (pago) => {
  const { data } = await axiosInstance.post('/api/pagos', pago);
  return data;
};

export const buscarTodosPagos = async (idFinca, pagina) => {
  const { data } = await axiosInstance.get(`/api/pagos/${idFinca}`, {
    params: { pagina },
  });

  return data;
};