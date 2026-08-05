let bulb=document.querySelector (".bulb");
let button=document.querySelector ("button");


button.addEventListener("click",function(){
    if(bulb.classList.contains("light")){
        bulb.classList.remove("light");
        button.textContent="On";
    }else{
        bulb.classList.add("light");
        button.textContent="Off";
    }
})