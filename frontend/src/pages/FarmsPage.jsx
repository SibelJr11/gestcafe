import FarmCard from "../components/FarmCard";
import Footer from "../components/Footer";

import { useFarms } from "../hooks/useFarms";

const FarmsPage = () => {
  const {
    fincas,
    cargando,
    mensajeError,
    guardarIdFincaYRedirigir,
  } = useFarms();

  return (
    <main className="min-h-screen flex flex-col bg-white p-4">

      <h1 className="text-center text-lg md:text-2xl font-semibold text-[#1B1B1B] mt-4">
        Mis fincas cafeteras
      </h1>

      <p className="text-sm md:text-md mt-4 text-[#3F3F3F]">
        Selecciona la finca que deseas gestionar.
      </p>

      {cargando && (
        <p
          role="status"
          className="text-center text-gray-500 mt-6"
        >
          Cargando fincas...
        </p>
      )}

      {!cargando && mensajeError && (
        <p
          role="alert"
          className="text-center text-red-500 mt-6"
        >
          {mensajeError}
        </p>
      )}

      {!cargando && !mensajeError && fincas.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No tienes fincas registradas o asignadas.
        </p>
      )}

      {!cargando && !mensajeError && fincas.length > 0 && (
        <div className="grid grid-cols-12 place-items-center gap-4 mt-6">
          {fincas.map((finca) => (
            <FarmCard
              key={finca.id_finca}
              finca={finca}
              onSeleccionar={guardarIdFincaYRedirigir}
            />
          ))}
        </div>
      )}

      <div className="mt-auto">
        <Footer />
      </div>

    </main>
  );
};

export default FarmsPage;