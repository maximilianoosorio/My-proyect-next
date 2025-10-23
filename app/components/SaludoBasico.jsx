/**
 * Propósito: Muestra un saludo básico que utiliza el objeto 'props' completo.
 * Permite mostrar un mensaje condicional si el usuario está 'entusiasta'.
 *
 * Props esperadas:
 * - nombre (string): El nombre de la persona a saludar.
 * - entusiasta (boolean): Si es 'true', muestra un mensaje adicional de entusiasmo.
 */
import React from 'react'

export default function SaludoBasico(props) {

  return (
    <>
     <h1>hola bienvenidos {props.nombre}</h1>

      {props.entusiasta ===  true ? (
        <p>¡Qué bueno verte tan entusiasta! 🎉</p>
      ) : (
        <p>Bienvenido.</p>
      )}
   </>
  )
}
