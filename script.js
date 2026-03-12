const inputTarefa = document.getElementById("inputTarefa")
const btnAdicionar = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem")

btnAdicionar.addEventListener("click", function(){

const texto = inputTarefa.value.trim()

if(texto === ""){
mensagem.innerHTML = "<div class='alert alert-danger'>Tarefa vazia!</div>"
return
}

const li = document.createElement("li")
li.className = "list-group-item d-flex justify-content-between align-items-center"

const checkbox = document.createElement("input")
checkbox.type = "checkbox"
checkbox.className = "form-check-input me-2"

const span = document.createElement("span")
span.textContent = texto

const remover = document.createElement("button")
remover.textContent = "Remover"
remover.className = "btn btn-danger btn-sm"

checkbox.addEventListener("change", function(){

if(checkbox.checked){
span.style.textDecoration = "line-through"
span.style.color = "gray"
}else{
span.style.textDecoration = "none"
span.style.color = "black"
}

})

remover.addEventListener("click", function(){
li.remove()
})

li.appendChild(checkbox)
li.appendChild(span)
li.appendChild(remover)

listaTarefas.appendChild(li)

inputTarefa.value = ""

mensagem.innerHTML = "<div class='alert alert-success'>Tarefa adicionada!</div>"

})