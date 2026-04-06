const display = document.getElementById("display");

function cal(input){
    display.value += input;
}
function cleardd(){
 display.value = "";
} 
function calculate(){
try{
 display.value = eval(display.value)
}catch(error){
 display.value = "Error";
}
}