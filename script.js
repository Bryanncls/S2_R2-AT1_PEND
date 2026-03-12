const input = document.getElementById("inputTarefa")
const btn = document.getElementById("btnAdicionar")
const lista = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem")

btn.addEventListener("click", function(){

const texto = input.value.trim()

if(texto === ""){
mensagem.innerHTML =
"<div class='alert alert-danger'>Tarefa vazia!</div>"
return
}

const li = document.createElement("li")
li.textContent = texto
li.className = "list-group-item"

lista.appendChild(li)

input.value = ""

mensagem.innerHTML =
"<div class='alert alert-success'>Tarefa adicionada!</div>"

})