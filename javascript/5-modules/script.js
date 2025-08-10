/******MODULE */
// Os módulos servem para quebrarmos o código em diferente arquivos, para facilitar a organização e compartilhamento de código comum.

// import { areaQuadrado, perimetroQuadrado } from './quadrado.js'; //1 forma
import quadrado from './quadrado.js'; //2 forma
import numeroAleatorio from './numeroAleatorio.js';


//areaQuadrado(4); //1 forma
//console.log(areaQuadrado(4))
console.log(quadrado.areaQuadrado(4)) //2 forma


//perimetroQuadrado(5);
//console.log(perimetroQuadrado(5)) //1 forma
console.log(quadrado.perimetroQuadrado(5)) //2 forma

numeroAleatorio();
console.log(numeroAleatorio())


