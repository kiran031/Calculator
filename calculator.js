console.log("javaScript started");


let input = document.querySelector(".calculator input")
let calculator = document.querySelectorAll(".calculator button");

Array.from(calculator).map((btn) => {
    btn.addEventListener('click', (e) => {
        
        if (e.target.innerHTML === "AC") {
            input.value = "";
        }else if(e.target.innerHTML === "="){
            try{
            input.value = eval(input.value.replace("x","*"));
            }catch(e){
               input.value = "Error";
            }
        }
        else {
            input.value += e.target.innerHTML;
        }
    })
})

