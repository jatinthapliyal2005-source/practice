let inp=document.querySelector("input");
let btn=document.querySelector("button");
let todoLists=document.querySelector(".todoList");
btn.addEventListener("click",function(){
    let val=inp.value;
    if(val.trim()==="")return
    let div=document.createElement("div")
    div.innerHTML+=`<div class="li">
                <div>
                    <h2>${val}</h2>
                </div>
                <div>
                    <button id="delete">DELETE</button>
                    <button id="edit">EDIT</button>
                </div>
            </div>`

            todoLists.append(div);

            let deleteBtn=div.querySelector("#delete")
            let editBtn=div.querySelector("#edit");
            let h2=div.querySelector("h2");

            deleteBtn.addEventListener("click",function(){
                div.remove();
            })

            editBtn.addEventListener("click",function(){
                let newTask=prompt("Enter new Task..",h2.textContent);
                if(newTask!==null && newTask!==""){
                    h2.textContent=newTask;
                }
            })
   inp.value="";
})