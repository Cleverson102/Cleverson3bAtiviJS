// primeira variável - selecionei o id titulo da tag titulo
let titulo = document.getElementById("titulo");
// segunda variável  - selecionei o id meuBotao da tag botao
let botao = document.getElementById("meuBotao");
// terceira variável - selecionei o id conteudo da tag conteudo
let conteudo = document.getElementById("conteudo");

//adicionei conteudo na tag h1
titulo.textContent = "titulo modificado";

//adicionei um clique que adiciona o comando
botao.addEventListener("click", function(){
    conteudo.textContent = "O botão foi clicado!";
});

//adicionei a classe no parágrafo do id conteúdo
conteudo.classList.add('conteudoClasse');

//adicionando uma classe no titulo no id título
titulo.classList.add('tituloClasse');