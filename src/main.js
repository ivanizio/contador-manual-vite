import '/src/style.css';
const botao = document.querySelector("#meuBotao");
const zerar = document.querySelector("#botaoZerar");
const titulo = document.querySelector("h1");

let contador = 0;

botao.addEventListener("click", () => {
    contador++;
    if (contador === 1) {
        botao.innerText = "Clique: " + contador; // Mudança para texto puro
    }else {
    botao.innerText = "Cliques: " + contador; // Mudança para texto puro
    if(contador >= 5){
        titulo.style.color = "gold";
    }
}
})
zerar.addEventListener("click", () => {
    contador = 0;
    botao.innerText = "Clique: " + contador;
    titulo.style.color = "#38bdf8";
})