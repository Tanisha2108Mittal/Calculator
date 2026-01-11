window.onload= function(){
let display= document.getElementById("display");
let buttons= document.querySelectorAll("button");
buttons.forEach(function(button){
    button.addEventListener("click", function(){
        if(button.classList.contains("reset")){
            display.value="";
        }else if(button.classList.contains("delete")){
            display.value=display.value.slice(0, -1);
        }else if(button.classList.contains("equal")){
            try{
                display.value= eval(display.value);
            }catch(e){
                display.value="ERROR";
            }
        }
        else{display.value += button.textContent;}
    });
});};