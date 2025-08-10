/******TUDO É OBJETO */
// Um objeto possui propriedades e métodos que podem ser diretos ou herdados (protótipo).

// Todo objeto possui um protótipo, menos o null e o undefined (este não é um objeto).

/**criacao do objeto***/
const menu = {
  selector: '.principal', //propriedade
  ativar(){ //metodo
    const menuElement = document.querySelector(this.selector);   
    menuElement.classList.add('active');
    console.log(menuElement);

  },
};

/**como acesso o objeto menu? com o .   ****/
// exemplo:  
//objeto.propriedade
menu.selector; 
//objeto.metodo()
console.log(menu.selector);// ".principal";
//objeto.metodo()
menu.ativar(); //adiciona active ao menu
//objeto.metodo()
menu.hasOwnProperty('class'); // método herdado

//objeto.metodo()
['10', '20', '30'].map(Number); 

//objeto.metodo()
console.log(['10', '20', '30'].map(Number));// [10, 20, 30];

//objeto.metodo()
'JavaScript'.toUpperCase(); // JAVASCRIPT
console.log('JavaScript'.toUpperCase());

const body = document.querySelector('body');
console.log(body);
//objeto.propriedade.metodo()
body.classList.add('js'); // adiciona JS ao Body

