const li = document.createElement("li")
li.className = "list-group-item d-flex justify-content-between"

const span = document.createElement("span")
span.textContent = texto

const remover = document.createElement("button")
remover.textContent = "Remover"
remover.className = "btn btn-danger btn-sm"

remover.addEventListener("click", function(){
li.remove()
})

li.appendChild(span)
li.appendChild(remover)

listaTarefas.appendChild(li)