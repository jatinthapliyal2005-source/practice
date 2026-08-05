let main=document.querySelector("main");
let btn=document.querySelector(".btn");

let timer=document.getElementById("timer");
let box=document.createElement("div");
let scorer=document.getElementById("scorer");
let layOff=document.querySelector(".layOff");
box.classList.add("box");
 let time=0;
 let score=0;
 let isClicked=false;
    let interval;
    const randomColor=()=>{ 
        let r=Math.floor(Math.random()*255);
        let g=Math.floor(Math.random()*255);
        let b=Math.floor(Math.random()*255);
        box.style.backgroundColor=`rgb(${r},${g},${b})`;
    }

    const randomPosition=()=>{
        isClicked=false;
        randomColor();
        main.append(box);

        let mainWidth=main.offsetWidth-box.offsetWidth;
        let mainHeight=main.offsetHeight-box.offsetHeight;
        

       
        
         let rX=Math.floor(Math.random()*mainWidth);
         let rY=Math.floor(Math.random()*mainHeight);
          box.style.left=`${rX}px`;
          box.style.top=`${rY}px`;
   
    };
    
   

btn.addEventListener("click",()=>{
    
    time=0;
    score=0;
    timer.textContent=time;
    scorer.textContent=score;
    randomPosition();
   
    clearInterval(interval);
   
   interval= setInterval(()=>{
        time+=1;
        timer.textContent=time;
        randomPosition();



    
},1000);

 setTimeout(()=>{
    clearInterval(interval);
    layOff.style.display="flex";
    btn.textContent="Restart";
    box.remove();
    setTimeout(()=>{
        layOff.style.display="none";
    },5000);
   

},10000);
});

box.addEventListener("click",()=>{

    if(isClicked) return;
    isClicked=true;
    
    score+=1;
    scorer.textContent=score;
    
    
})