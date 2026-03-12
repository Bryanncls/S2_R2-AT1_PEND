const checkbox = document.createElement("input")
checkbox.type = "checkbox"
checkbox.className = "form-check-input me-2"

checkbox.addEventListener("change", function(){

if(checkbox.checked){
span.style.textDecoration = "line-through"
span.style.color = "gray"
}else{
span.style.textDecoration = "none"
span.style.color = "black"
}

})

li.appendChild(checkbox)
li.appendChild(span)
li.appendChild(remover)