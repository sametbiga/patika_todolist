const btn = document.querySelector("#btn")
const nameInput = document.querySelector("#nameInput")
const main = document.querySelector("#main")

btn.addEventListener('click' , go);

function go(){
    if(nameInput.value === ""){
        alert("bir şeyler yazınız")
    }else{
        let parag = document.createElement('p')
        let buton = document.createElement('button')
        buton.classList.add('buttonn')
        main.appendChild(buton)
        main.appendChild(parag)
        buton.innerText += `X`
        parag.innerText += nameInput.value
        nameInput.value = ""
        buton.addEventListener('click', goo)
        function goo(){
                parag.remove()
                buton.remove()
            }
    }

}
