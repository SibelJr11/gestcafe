import { Formik, Form, Field, ErrorMessage } from 'formik';
import { showSuccessAlert } from './Alerts/AlertService';

import {
  adminInitialValues,
  adminValidationSchema,
} from '../validations/adminValidation';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none bg-gray-50 text-[#1B1B1B]';

const ModalAdmin = ({ finca, asignarAdministrador, onCerrar }) => {
  const enviarAsignacion = async (values, { setStatus }) => {
    setStatus(undefined);

    let response;

    try {
      response = await asignarAdministrador(values);
    } catch {
      setStatus('No fue posible asignar el administrador.');
      return;
    }

    onCerrar();
    showSuccessAlert(response.message);
  };

  return (
    <div className="card bg-white w-96 md:w-full max-w-sm shrink-0 shadow-2xl">
      <Formik
        initialValues={adminInitialValues(finca)}
        validationSchema={adminValidationSchema}
        onSubmit={enviarAsignacion}
        enableReinitialize
      >
        {({ isSubmitting, status }) => (
          <Form className="card-body p-9 md:p-8">
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-[#1B1B1B] hover:text-[#3F3F3F]"
              onClick={onCerrar}
              disabled={isSubmitting}
              aria-label="Cerrar"
            >
              ✕
            </button>

            <h3 className="text-xl font-semibold text-[#1B1B1B] mb-2">
              Asignar administrador
            </h3>

            <div className="form-control">
              <label htmlFor="nombreFinca" className="label">
                <span className="text-sm text-[#3F3F3F]">
                  Finca.
                </span>
              </label>

              <input
                id="nombreFinca"
                type="text"
                readOnly
                value={finca?.nombre ?? ''}
                className={inputClass}
              />
            </div>

            <div className="form-control">
              <label htmlFor="id_administrador" className="label">
                <span className="text-sm text-[#3F3F3F]">
                  Ingresa la cédula del administrador.
                </span>
              </label>

              <Field
                id="id_administrador"
                name="id_administrador"
                type="text"
                placeholder="Cédula"
                className={inputClass}
              />

              <ErrorMessage
                name="id_administrador"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {status && (
              <p className="text-red-500 text-sm" role="alert">
                {status}
              </p>
            )}

            <div className="modal-action">
              <button
                type="submit"
                className="btn bg-[#1A4D2E] text-[#F4E3C0] border-none"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Asignando...' : 'Asignar'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ModalAdmin;