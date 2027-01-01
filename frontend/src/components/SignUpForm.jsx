import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { useSignUp } from "../hooks/useSignUp";
import {
  signUpInitialValues,
  signUpValidationSchema,
} from "../validations/signUpValidation";

const inputClassName =
  "input input-bordered w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none bg-gray-50 text-[#1B1B1B]";

const selectClassName =
  "select select-bordered focus:outline-none w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-[#1B1B1B]";

const labelClassName = "text-sm text-[#3F3F3F]";

const errorClassName = "text-red-500 text-sm";


const SignUpForm = () => {

  const { guardarUsuario  } = useSignUp();

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((previousState) => !previousState);
  };

  return (
<div className="card rounded-none  w-full max-w-xl shrink-0 shadow-2xl bg-white md:rounded-2xl">

      <Formik
        initialValues={signUpInitialValues}
        validationSchema={signUpValidationSchema}
        onSubmit={guardarUsuario }
      >
        {({isSubmitting,handleChange, handleBlur}) => (
          <Form className="card-body">
           <h3 className="text-xl md:text-2xl font-semibold text-[#1B1B1B] mb-2">
              Registro de usuario
            </h3>
             <div className="grid sm:grid-cols-12 md:grid-cols-2 md:gap-2">
              {/* Tipo de Rol */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Tipo de usuario </span>
              </label>
              <Field
                as="select"
                name="rol"
                className={selectClassName}
              >
                <option value="" disabled>
                  Seleccione su rol
                </option>
                <option value="PROPIETARIO">CAFICULTOR / PROPIETARIO</option>
                <option value="ADMINISTRADOR">ADMINISTRADOR</option>
              </Field>
              <ErrorMessage
                name="rol"
                component="div"
                className={errorClassName}
              />
            </div>


            {/* Tipo de Documento */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Tipo de documento</span>
              </label>
              <Field
                as="select"
                name="tipo_documento"
                className={selectClassName}
              >
                <option value="" disabled>
                  Tipo
                </option>
                <option value="CÉDULA DE CIUDADANIA">CEDULA DE CIUDADANIA</option>
                <option value="CÉDULA DE EXTRANJERIA">CEDULA DE EXTRANJERIA</option>
                <option value="NIT">NIT</option>
              </Field>
              <ErrorMessage
                name="tipo_documento"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Número de Identificación */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Ingrese su número de identificación</span>
              </label>
              <Field
                type="text"
                name="no_identificacion"
                placeholder="No. Identificación"
                className = {inputClassName}
              />
              <ErrorMessage
                name="no_identificacion"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Nombres */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Ingrese sus nombres</span>
              </label>
              <Field
                type="text"
                name="nombres"
                placeholder="Nombres"
                className={inputClassName}
                onChange={(e) => handleChange(e.target.name)(e.target.value.toUpperCase())}
                onBlur={handleBlur}
              />
              <ErrorMessage
                name="nombres"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Apellidos */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Ingrese sus apellidos</span>
              </label>
              <Field
                type="text"
                name="apellidos"
                placeholder="Apellidos"
                className={inputClassName}
                onChange={(e) => handleChange(e.target.name)(e.target.value.toUpperCase())}
                onBlur={handleBlur}
              />
              <ErrorMessage
                name="apellidos"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Celular */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>Ingrese su número celular</span>
              </label>
              <Field
                type="text"
                name="celular"
                placeholder="Celular"
                className={inputClassName}
                />
              <ErrorMessage
                name="celular"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Correo Electrónico */}
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>
                  Correo electrónico (Opcional)
                </span>
              </label>
              <Field
                type="email"
                name="correo"
                placeholder="Ingrese su correo electrónico"
                className={inputClassName}
              />
              <ErrorMessage
                name="correo"
                component="div"
                className={errorClassName}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className={labelClassName}>
                  Crea una contraseña segura
                </span>
              </label>
              <div className="relative">
                <Field
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  className="input input-bordered w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none bg-gray-50 text-[#1B1B1B] pr-10"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-3 flex items-center text-[#3F3F3F]  hover:text-[#1B1B1B]"
                >
                  {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                </button>
              </div>
              <ErrorMessage
                name="password"
                component="div"
                className={errorClassName}
              />
            </div>
            </div>
            {/* Botón de Enviar */}
            <div className="form-control mt-4">
              <button type="submit" className="btn bg-[#1A4D2E] text-[#F4E3C0] border-none" disabled={isSubmitting}>
               {isSubmitting ? 'Registrando...' : 'Registrar'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SignUpForm;
