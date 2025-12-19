const display = document.querySelector(".display") 
const number = document.querySelectorAll(".num")
const operation = document.querySelectorAll(".operation")
const equal2 = document.querySelectorAll(".equ2")
const del = document.querySelectorAll(".del")
const clear = document.querySelectorAll(".clear")




let currentInput = ""

display.value = "0"


number.forEach(btn =>{
    btn.addEventListener("click", () =>{
        currentInput += btn.innerHTML
       display.value = currentInput
    })
})

operation.forEach(btn =>{
     btn.addEventListener("click", () =>{
        if (currentInput !== "" && !/[+/.*\-%]$/.test(currentInput)){
            currentInput += btn.innerHTML
       display.value = currentInput
        }
     })
})

clear.forEach(btn =>{
   btn.addEventListener("click", () =>{
    currentInput = ""
    display.value = "0"

   }) 
})



del.forEach(btn =>{
   btn.addEventListener("click", () =>{
    currentInput = currentInput.slice(0, -1)
    display.value = currentInput

   }) 
})



equal2.forEach(btn =>{
    btn.addEventListener("click", () => {
      if (currentInput !== "")
      {
          try{
            let result = eval(currentInput)
            display.value = result
            currentInput = ""
           

        }catch{
            display.value = "Error"
            currentInput = ""
        }
      }
    })
})


