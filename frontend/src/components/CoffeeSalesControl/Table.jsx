import { useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/solid';

import {
  convertirAPesosColombiano,
  formatearSoloFecha,
} from '../../utils/formatter';

const VENTAS_POR_PAGINA = 5;
const KILOS_POR_CARGA = 125;

const estilosCafe = {
  'CAFÉ VERDE': 'bg-[#2E7D32] text-[#F4E3C0]',
  'CAFÉ SECO': 'bg-[#eff170] text-[#1B1B1B]',
  PASILLA: 'bg-[#553a07fb] text-[#F4E3C0]',
};

const calcularCargas = (kilos) => Math.round(kilos / KILOS_POR_CARGA);

const Table = ({ ventas, abrirModalVenta }) => {
  const [paginaActual, setPaginaActual] = useState(1);

  const totalPaginas = Math.max(
    1,
    Math.ceil(ventas.length / VENTAS_POR_PAGINA)
  );

  const pagina = Math.min(paginaActual, totalPaginas);
  const inicio = (pagina - 1) * VENTAS_POR_PAGINA;
  const ventasActuales = ventas.slice(inicio, inicio + VENTAS_POR_PAGINA);

  return (
    <div>
      <div className="overflow-x-scroll sm:overflow-x-scroll">
        <table className="table table-auto size-full border-separate border-spacing-0 table-sm sm:table-sm md:table-sm lg:table-md">
          <thead className="bg-[#1A4D2E] text-xs md:text-sm text-[#E0D2B8] text-semibold">
            <tr>
              <th>Fecha</th>
              <th>Kilos</th>
              <th>Cargas</th>
              <th>Precio</th>
              <th>Tipo de café</th>
              <th className="w-auto">Opciones</th>
            </tr>
          </thead>

          <tbody className="text-[#3F3F3F]">
            {ventasActuales.map((venta) => (
              <tr key={venta.id_venta}>
                <th className="w-auto border-b font-semibold border-gray-300 text-xs md:text-sm">
                  {formatearSoloFecha(venta.fecha)}
                </th>

                <td className="border-b border-gray-300 text-xs md:text-sm">
                  {venta.cantidad}
                </td>

                <td className="border-b border-gray-300 text-xs md:text-sm">
                  {calcularCargas(venta.cantidad)}
                </td>

                <td className="border-b border-gray-300 font-semibold text-md md:text-lg">
                  {convertirAPesosColombiano(venta.valor)}
                </td>

                <td className="text-center border-b border-gray-300">
                  <div
                    className={`badge badge-sm text-xs xs:w-full md:badge-lg md:text-sm py-4 font-semibold border-none ${
                      estilosCafe[venta.tipo_cafe] ??
                      'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {venta.tipo_cafe}
                  </div>
                </td>

                <td className="border-b border-gray-300 w-fit">
                  <button
                    type="button"
                    className="btn btn-sm text-xs lg:btn-md flex items-center gap-1 bg-[#1A4D2E] text-[#F4E3C0] border-none min-w-max"
                    onClick={() => abrirModalVenta(venta)}
                  >
                    <PencilSquareIcon className="h-5 w-5" />
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4 w-full text-xs md:text-sm text-[#1B1B1B]">
        <span>Ventas: {ventas.length}</span>

        <div className="flex items-center gap-3">
          <span>
            Página {pagina} de {totalPaginas}
          </span>

          <button
            type="button"
            className="btn btn-xs md:btn-sm bg-[#1A4D2E] text-[#F4E3C0] border-none flex items-center"
            disabled={pagina === 1}
            onClick={() => setPaginaActual(pagina - 1)}
            aria-label="Página anterior"
          >
            <ChevronLeftIcon className="w-3 md:w-4" />
          </button>

          <button
            type="button"
            className="btn btn-xs md:btn-sm bg-[#1A4D2E] text-[#F4E3C0] border-none flex items-center"
            disabled={pagina === totalPaginas}
            onClick={() => setPaginaActual(pagina + 1)}
            aria-label="Página siguiente"
          >
            <ChevronRightIcon className="w-3 md:w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;