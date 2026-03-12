const input = document.getElementById("item")
const btn = document.getElementById("btnAdicionar")
const lista = document.getElementById("lista")

btn.addEventListener("click", function(){

const li = document.createElement("li")

li.textContent = input.value
li.className = "list-group-item"

lista.appendChild(li)

input.value = ""

})