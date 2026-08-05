let inp=document.querySelector ("input");
let btn=document.querySelector ("button");
btn.addEventListener("click",function(){
    console.log(inp.value);
    console.log(inp.getAttribute("value"));
});