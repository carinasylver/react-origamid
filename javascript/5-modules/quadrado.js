/**1 forma de export */
// export function areaQuadrado(l) {
//   return l * l;
// }

// export function perimetroQuadrado(l) {
//   return 4 * l;
// }

/**ou 2 forma */

function areaQuadrado(l) {
  return l * l;
}

function perimetroQuadrado(l) {
  return 4 * l;
}

const quadrado = {
  areaQuadrado,
  perimetroQuadrado
}
export default quadrado;