let naam=document.querySelector("#name");
let email=document.querySelector("#mail");
let users=document.querySelector(".users");
let form=document.querySelector("form");
let url=document.querySelector("#url");

let userList=[
  {
    "id": 1,
    "name": "James Walker",
    "gmail": "james.walker@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    "id": 2,
    "name": "Sophia Johnson",
    "gmail": "sophia.johnson@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    "id": 3,
    "name": "Michael Brown",
    "gmail": "michael.brown@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    "id": 4,
    "name": "Emma Davis",
    "gmail": "emma.davis@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    "id": 5,
    "name": "William Anderson",
    "gmail": "william.anderson@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/5.jpg"
  }
]
 const ui=()=>{
    users.innerHTML="";
    userList.forEach(function(elem,index){
     users.innerHTML+=` <div class="userCards">
        <div class="imgBox">
            <img src="${elem.imgUrl}" alt="">
        </div>
        <div class="details">
            <h2>Name-${elem.name}</h2>
            <h2>Gmail-${elem.gmail}</h2>
        </div>
        <div class="actions">
            <button id="edit">Edit</button>
            <button onclick="del(${index})" id="delete">Delete</button>
        </div>
    </div>`


})
 }
 ui();

form.addEventListener("submit",function(e){
    e.preventDefault();
    let name = naam.value;
    let gmail=email.value;
    let imgUrl=url.value;
    if(name.trim()==="" && gmail.trim()==="")return
    userList.push({
        name,
        gmail,
        imgUrl,
    })
    ui();
    form.reset();

})

let del =(index)=>{
    userList.splice(index,1)
    ui();


}
