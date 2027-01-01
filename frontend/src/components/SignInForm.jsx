import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";

import { useLogin } from "../hooks/useLogin";
import {
  loginInitialValues,
  loginValidationSchema,
} from "../validations/loginValidation";

const inputClassName =
  "input input-bordered w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none bg-gray-50 text-[#1B1B1B]";

const labelClassName = "text-sm mb-1 text-[#3F3F3F]";

const errorClassName = "text-red-500 text-sm mt-1";

const linkClassName =
  "label-text-alt link link-hover text-[#5E5E5E]";

const SignInForm = () => {
  const { handleLogin } = useLogin();

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((previousState) => !previousState);
  };

  return (
    <div className="card bg-white w-5/6 md:w-full max-w-sm shrink-0 shadow-2xl">

      <Formik
        initialValues={loginInitialValues}
        validationSchema={loginValidationSchema}
        onSubmit={handleLogin}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="card-body p-6 md:p-8">

            <div className="flex justify-center">
              <img
                src="/images/LOGO_GESTCAFE.jpg" className="w-20 md:w-24" alt="Logo de GestCafe"/>
              </div>

            {/* Campo de usuario */}
            <div className="form-control mt-2 md:mt-4">
              <label
                htmlFor="no_identificacion"
                className={labelClassName}
              >
                Ingrese su usuario.
              </label>

              <Field
                id="no_identificacion"
                name="no_identificacion"
                type="text"
                inputMode="numeric"
                autoComplete="username"
                placeholder="Usuario"
                className={inputClassName}
                aria-invalid={
                  Boolean(
                    touched.no_identificacion &&
                    errors.no_identificacion
                  )
                }
                aria-describedby={
                  touched.no_identificacion &&
                  errors.no_identificacion
                    ? "identificacion-error"
                    : undefined
                }
              />

              <ErrorMessage
                id="identificacion-error"
                name="no_identificacion"
                component="div"
                className={errorClassName}
              />
            </div>

            {/* Campo de contraseña */}
            <div className="form-control">
              <label
                htmlFor="password"
                className={labelClassName}
              >
                Ingrese su contraseña.
              </label>

              <div className="relative">
                <Field
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Contraseña"
                  className={`${inputClassName} pr-10`}
                  aria-invalid={
                    Boolean(touched.password && errors.password)
                  }
                  aria-describedby={
                    touched.password && errors.password
                      ? "password-error"
                      : undefined
                  }
                />

                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  aria-label={
                    showPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  className="absolute inset-y-0 right-3 flex items-center text-[#3F3F3F] hover:text-[#1B1B1B]"
                >
                  {showPassword ? (
                    <EyeSlashIcon
                      className="w-5 h-5"
                      aria-hidden="true"
                    />
                  ) : (
                    <EyeIcon
                      className="w-5 h-5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>

              <ErrorMessage
                id="password-error"
                name="password"
                component="div"
                className={errorClassName}
              />

              {/* Opciones de navegación */}
              <div className="flex flex-col gap-2 mt-0">
               <div className="label">
                  <Link
                    to="/reset-password"
                    className={linkClassName}
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                
                  <br />
                
                  <Link
                    to="/register-user"
                    className={linkClassName}
                  >
                    ¿Eres nuevo? Crea tu usuario
                  </Link>
              </div>
              </div>
            </div>

            {/* Botón de envío */}
            <div className="form-control mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn bg-[#1A4D2E] text-[#F4E3C0] border-none"
              >
                {isSubmitting ? "Ingresando..." : "Ingresar"}
              </button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SignInForm;