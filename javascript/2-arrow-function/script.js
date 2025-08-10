/******ARROW FUNCTION */
// A principal diferença é o contexto do this. A arrow function não cria o próprio this.

// 1 forma de criar funçao
// function upperName(name) {
//   return name.toUpperCase();
// }
// upperName('Carina'); 

/** 2 forma criando uma expressao, q seria algo que vou atribuir a uma variavel */
const upperName = function (name) {
  return name.toUpperCase(); 
};
upperName('Carina'); 
console.log(upperName('Carina'));// CARINA

/** 3 forma  tirar o function e colocar uma "flecha" */
const lowerName = name => {
  return name.toLowerCase();
};
lowerName('Carina');
console.log(lowerName('Carina')); //carina

const countLetters = word => word.length;
countLetters('Carina'); 
console.log(countLetters('Carina'));// 6

