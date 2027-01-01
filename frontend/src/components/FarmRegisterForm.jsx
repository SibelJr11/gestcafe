import { Formik, Form, Field, ErrorMessage } from "formik";
import { useFarmRegister } from "../hooks/useFarmRegister";
import { farmValidationSchema } from "../validations/farmValidation";

const inputClassName =
  "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none bg-gray-50 text-[#1B1B1B]";

const labelClassName = "text-sm text-[#3F3F3F]";
const errorClassName = "text-red-500 text-sm";

const camposFinca = [
  {
    nombre: "nombre",
    etiqueta: "Ingrese el nombre de la finca",
    placeholder: "Nombre",
    mayusculas: true,
  },
  {
    nombre: "ubicacion",
    etiqueta: "¿Dónde está ubicada la finca?",
    placeholder: "Ubicación",
    mayusculas: true,
  },
  {
    nombre: "cultivo",
    etiqueta: "¿Cuál es el cultivo principal?",
    placeholder: "Cultivo",
    mayusculas: true,
  },
  {
    nombre: "hectareas",
    etiqueta: "¿Cuántas hectáreas son?",
    placeholder: "Tamaño",
    inputMode: "numeric",
  },
];

const FarmRegisterForm = ({finca,esRegistroInicial = false,onCerrar}) => {

  const {valoresIniciales,esEdicion,guardarFinca} = useFarmRegister({
       finca,
       esRegistroInicial,
       onCerrar,
     });

  const titulo = esEdicion ? "Modificar datos de la finca" : "Registrar finca";

  const textoBoton = esEdicion ? "Modificar" : "Registrar";

  const textoProcesando = esEdicion ? "Modificando..." : "Registrando...";

  const cerrarModal = (resetForm) => {
    resetForm();
    onCerrar?.();
  };

  return (
    <div className="card bg-white w-5/6 md:w-full max-w-lg shrink-0 shadow-2xl">
      <Formik
        initialValues={valoresIniciales}
        enableReinitialize
        validationSchema={farmValidationSchema}
        onSubmit={guardarFinca}
      >
        {({isSubmitting,resetForm,setFieldValue,errors, touched}) => (
          <Form className="card-body">

            {!esRegistroInicial && (
              <button
                type="button"
                onClick={() => cerrarModal(resetForm)}
                aria-label="Cerrar formulario"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-[#1B1B1B] hover:text-[#3F3F3F]"
              >
                ✕
              </button>
            )}

            <h3 className="text-lg md:text-2xl font-semibold text-[#1B1B1B] mb-2">
              {titulo}
            </h3>

            {camposFinca.map((campo) => (
              <div
                key={campo.nombre}
                className="form-control"
              >
                <label
                  htmlFor={campo.nombre}
                  className="label"
                >
                  <span className={labelClassName}>
                    {campo.etiqueta}
                  </span>
                </label>

                <Field
                  id={campo.nombre}
                  name={campo.nombre}
                  type="text"
                  inputMode={campo.inputMode}
                  placeholder={campo.placeholder}
                  className={inputClassName}
                  onChange={(evento) => {
                    const valor = evento.target.value;

                    setFieldValue(
                      campo.nombre,
                      campo.mayusculas
                        ? valor.toUpperCase()
                        : valor
                    );
                  }}
                  aria-invalid={Boolean(
                    touched[campo.nombre] &&
                    errors[campo.nombre]
                  )}
                  aria-describedby={
                    touched[campo.nombre] &&
                    errors[campo.nombre]
                      ? `${campo.nombre}-error`
                      : undefined
                  }
                />

                <ErrorMessage
                  id={`${campo.nombre}-error`}
                  name={campo.nombre}
                  component="div"
                  className={errorClassName}
                />
              </div>
            ))}

            <div className="form-control mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn bg-[#1A4D2E] text-[#F4E3C0] border-none"
              >
                {isSubmitting
                  ? textoProcesando
                  : textoBoton}
              </button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FarmRegisterForm;