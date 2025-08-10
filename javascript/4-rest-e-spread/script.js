/******REST E SPREAD */

/*******REST****/
function showList(empresa, ...clients) {
  clients.forEach((client) => {
    console.log(client, empresa);
  });
}

        //empresa  //...clients vai pegar todos os clientes do array
showList('Google', 'André', 'Pedro', 'João');


/*******SPREAD***/

// Arrays
const numeros = [1, 4, 9, 2, 3, 6, 20];
Math.max(...numeros);// vai passar um num de cada vez como arg da funçao
console.log(Math.max(...numeros)); // retorna 20.

const numeros2 = [10, ...numeros, 24, 32, 32];
console.log(numeros2);


// Transformar ArrayLike and Array
const items = document.querySelectorAll('li');

// items.map() não existe, agora [...items]
// é uma nova array, com cada elemento de items.
[...items].map((item) => (item.innerText = 'Teste'));

// Objetos
const carro = {
  cor: 'azul',
  portas: 4,
  ano: 2020,
};

const cloneCarro = { ...carro };
const carroEsportivo = { turbo: true, ...carro };
console.log(cloneCarro);
console.log(carroEsportivo);
