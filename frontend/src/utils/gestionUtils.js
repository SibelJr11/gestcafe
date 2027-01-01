const KILOS_POR_ARROBA = 12.5;

export const calcularValorKilo = (precioArroba) => {
  return Number(precioArroba) / KILOS_POR_ARROBA;
};

export const calcularSalario = (kilos, precioArroba) => {
  return Number(kilos) * calcularValorKilo(precioArroba);
};

export const agruparPorFecha = (registros) => {
  return registros.reduce((historial, registro) => {
    const { fecha } = registro;

    if (!historial[fecha]) {
      historial[fecha] = [];
    }

    historial[fecha].push(registro);

    return historial;
  }, {});
};
