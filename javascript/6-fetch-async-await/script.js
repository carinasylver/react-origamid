/******FETCH */
// Envia requisições assíncronas para o servidor. Serve para acessarmos/escrevermos dados em apis externas.

// fetch('https://ranekapi.origamid.dev/json/api/produto')
//   .then((response) => response.json())
//   .then((json) => {
//     console.log(json);
//   });


  fetch('https://raw.githubusercontent.com/carinasylver/oscsPelotas_api/main/oscsPelotas.json')
  .then((response) => response.json())
  .then((json) => {
    console.log(json);
  });

//then é um metodo do fetch
//response função de callback


/******ASYNC / AWAIT */
// Fetch retorna uma promisse. É possível criarmos funções assíncronas, que irão esperar a promisse resolver, antes de continuar com o código.

async function fetchProdutos(url) {
  const response = await fetch(url);
  // console.log(response);// retorna o obj de resposta
  const json = await response.json();
  return json;
}

async function produtos() {
  const produtos = await fetchProdutos('https://ranekapi.origamid.dev/json/api/produto');
  console.log(produtos);
}

produtos();


// https://www.origamid.com/curso/react-completo/0103-javascript-2