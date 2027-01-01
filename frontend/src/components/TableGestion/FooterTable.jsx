import { useSelector } from "react-redux";
import { convertirAPesosColombiano } from "../../utils/formatter";
import { calcularSalario } from "../../utils/gestionUtils";

const FooterTable = ({ empleados }) => {
  const precioArroba = useSelector(
    (state) => state.precioArroba.precio
  );

  const totalKilos = empleados.reduce(
    (total, empleado) => total + Number(empleado.kilos),
    0
  );

  const totalPagar = calcularSalario(totalKilos, precioArroba);

  return (
    <div className="text-[#3F3F3F] text-md md:text-lg font-semibold">
      <p>Total kilos recolectados: {totalKilos}</p>

      <p>
        Total a pagar: {convertirAPesosColombiano(totalPagar)}
      </p>
    </div>
  );
};

export default FooterTable;