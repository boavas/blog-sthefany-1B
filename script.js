//cria um constante que seleciona o botão no html
const botao = document.querySelector("button");
//cria um evemto de click e chama a função botaoClicado
botao.addEventListener("click",botaoClicado);

//cria a função que fará com que o texto do numero zero some + 1 a cada click
function botaoClicado() {
    let texto= botao.querySelector("span");
    texto.textContent++;
}

//legendas
//querySelector: seleiona o primeiro elemento que corresponde a um seletor CSS especifico.
//addEventListener: adiciona um evento de click, permitindo que voce execute uma função quando o evento ocorre.
