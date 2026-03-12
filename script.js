const nome = document.getElementById("nome")
const btn = document.getElementById("btnEnviar")
const mensagem = document.getElementById("mensagem")

btn.addEventListener("click", function(){

mensagem.textContent = "Olá " + nome.value + "!"

})