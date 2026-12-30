let botao = document.getElementById("button");
let caixa = document.getElementById("text");
let texto = "";
let lista = document.getElementById("list")


botao.addEventListener("click", function(){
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
})
