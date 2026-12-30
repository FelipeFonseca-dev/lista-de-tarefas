let botao = document.getElementById("button");
let caixa = document.getElementById("text");
let lista = document.getElementById("list");

function criarRisco(item) {
    item.addEventListener("click", function(){
        item.classList.toggle("risco")
    })
};

function criarRemover(item) {
    let remover = document.createElement("button")
    remover.textContent = "X";
    remover.classList.add("botaoX")
    item.appendChild(remover);

    remover.addEventListener("click", function(){
        item.remove("item")
    })
}


function criarLista() {
    let texto = caixa.value

    if(texto !== "") {
        let itemLista = document.createElement('li');
        itemLista.textContent = texto;
        lista.appendChild(itemLista);

        
        criarRemover(itemLista)
        criarRisco(itemLista)
        

        caixa.value = '';
        caixa.focus();
    }
};

botao.addEventListener("click", criarLista);



/* versão antiga *\
/* botao.addEventListener("click", function(){
    texto = caixa.value;
    
    if(texto !== "") {
        let itemLista = document.createElement('li');
        itemLista.textContent = texto;
        lista.appendChild(itemLista);

        caixa.value = '';
        caixa.focus();

        itemLista.addEventListener("click", function(){
            itemLista.classList.toggle("risco")
        })
    }
}) */
