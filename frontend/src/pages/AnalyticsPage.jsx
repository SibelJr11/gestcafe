import { Navigate } from 'react-router-dom';
import { useAnalytics } from '../hooks/useAnalytics';
import CoffeeProductionChart from '../components/Graphics/CoffeeProductionChart';

const AnalyticsPage = () => {
  const nombreFinca = sessionStorage.getItem('nombre_finca');
  const idFinca = sessionStorage.getItem('id_finca');

  const {
    anio,
    setAnio,
    cargando,
    graficos,
    mensajeError,
  } = useAnalytics(idFinca);

  const anioActual = new Date().getFullYear();

  const aniosDisponibles = Array.from(
    { length: Math.max(1, anioActual - 2022 + 1) },
    (_, indice) => anioActual - indice
  );

  if (!idFinca) {
    return <Navigate to="/farms" replace />;
  }

  return (
    <div>
      <div className="flex justify-between mt-2 p-2">
        <h1 className="font-semibold text-[#1B1B1B] text-lg md:text-2xl">
          Análisis de Café (Finca {nombreFinca})
        </h1>

        <div>
          <select
            className="select select-sm md:select-md w-full text-sm md:text-lg bg-white text-[#1B1B1B]"
            value={anio}
            onChange={(event) => setAnio(Number(event.target.value))}
            aria-label="Seleccionar año"
          >
            {aniosDisponibles.map((anioDisponible) => (
              <option key={anioDisponible} value={anioDisponible}>
                {anioDisponible}
              </option>
            ))}
          </select>
        </div>
      </div>

      {cargando && (
        <p className="text-center p-6 text-gray-500" role="status">
          Cargando estadísticas...
        </p>
      )}

      {mensajeError && (
        <p className="text-center p-6 text-red-500" role="alert">
          {mensajeError}
        </p>
      )}

      {!cargando && !mensajeError && graficos.length === 0 && (
        <p className="text-center p-6 text-gray-500">
          No hay estadísticas registradas para el año seleccionado.
        </p>
      )}

      <div className="grid grid-cols-12 gap-4 mt-4">
        {graficos.map(({ tipoCafe, datos }) => (
          <div
            key={tipoCafe}
            className="card col-span-12 w-auto shadow-xl bg bg-white p-6"
          >
            <CoffeeProductionChart
              datos={datos}
              tipoCafe={tipoCafe}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsPage;