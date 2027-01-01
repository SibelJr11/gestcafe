import { CalendarIcon } from '@heroicons/react/24/solid';
import {
  convertirAPesosColombiano,
  formatearFechaConHora,
} from '../../utils/formatter';

const PaymentCard = ({ pago }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-[#c4f4be] rounded-xl shadow-md">
      <div className="flex items-center space-x-4">
        <CalendarIcon className="h-10 w-10 text-[#1A4D2E]" />

        <div>
          <h2 className="text-sm md:text-lg font-semibold text-[#3F3F3F]">
            {pago.empleado}
          </h2>

          <p className="text-xs md:text-sm text-[#5E5E5E]">
            {formatearFechaConHora(pago.fecha)}
          </p>

          <p className="text-xs md:text-sm text-[#5E5E5E]">
            {pago.observacion}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-end">
        <span className="text-sm md:text-lg font-bold text-[#1B1B1B]">
          {convertirAPesosColombiano(pago.valor)}
        </span>

        <span className="mt-1 px-2 py-1 text-xs md:text-sm rounded-lg bg-[#2E7D32] text-[#F4E3C0] font-semibold">
          Pagado
        </span>
      </div>
    </div>
  );
};

export default PaymentCard;