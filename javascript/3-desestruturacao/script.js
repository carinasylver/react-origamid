/******DESESTRUTURAÇÃO */
// É possivel desestruturar objetos e arrays.

// function handleMouseMove(event) {
//   const clientX = event.clientX;
//   const clientY = event.clientY;
//   console.log(clientX, clientY);
// }

// Irá definir uma constante para cada propriedade
// dentro de event, que tiver o mesmo nome que a constante.
// function handleMouseMove(event) {
//   const { clientX, clientY } = event;
//   console.log(clientX, clientY);
// }

// Podemos desestruturar o parâmetro
function handleMouseMove({ clientX, clientY }) {
  console.log(clientX, clientY);
}

document.documentElement.addEventListener('mousemove', handleMouseMove);


//desestruturação de arrays
const frutas = ['Banana', 'Uva'];
//desestruturacao
const [fruta1, fruta2] = frutas;

console.log(frutas)// [banana, uva]
console.log(fruta1); //banana
console.log(fruta2);//Uva



const useQuadrado = [
  4,
  function (lado) {
    return 4 * lado;
  },
];
//desestruturacao
const [lados, area] = useQuadrado;
console.log(lados);
console.log(area(10));


