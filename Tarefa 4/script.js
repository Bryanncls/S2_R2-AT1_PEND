const inputTarefa = document.getElementById("inputTarefa")
const btnAdicionar = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem")

btnAdicionar.addEventListener("click", function(){

const texto = inputTarefa.value.trim()

if(texto === ""){
mensagem.innerHTML =
"<div class='alert alert-danger'>Tarefa vazia!</div>"
return
}

const li = document.createElement("li")
li.textContent = texto
li.className = "list-group-item"

listaTarefas.appendChild(li)

inputTarefa.value = ""

mensagem.innerHTML =
"<div class='alert alert-success'>Tarefa adicionada!</div>"

})