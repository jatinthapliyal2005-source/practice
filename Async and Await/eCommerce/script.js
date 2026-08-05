let createBtn=document.querySelector("#createBtn");
let closeBtn=document.querySelector("#X")
let formDiv=document.querySelector(".form");
let form=document.querySelector("form");
let productsDiv=document.querySelector(".products");
let update=null;
  
createBtn.addEventListener("click",function(){
    formDiv.style.display="flex";

})

closeBtn.addEventListener("click",function(){
    formDiv.style.display="none";
    
})

let productData=JSON.parse(localStorage.getItem("products"))||[];




let ui=()=>{
    productsDiv.innerHTML="";
    productData.forEach(function(elem,index){
        
        productsDiv.innerHTML+=`                 <div class="productCards">
                <div class="img">
                    <img src="${elem.url}" alt="">
                </div>
                <div class="details">
                <h1>${elem.name}</h1>
                <p>${elem.description}</p>
                <p>${elem.price}</p>
            </div>
            <div class="buttons">
                <button onclick="deleteElement('${index}')" id="del">delete</button>
                <button onclick="updateElement('${elem.name}')"  id="up">update</button>
            </div>
            </div>
               `

    })
}
ui();


form.addEventListener("submit",function(e){
    e.preventDefault();

    console.log(e);
    let name=e.target[0].value;
    let description=e.target[1].value;
    let price=e.target[2].value;
    let url=e.target[3].value;

    if(name.trim()==="" || description.trim()==="" || price.trim()==="" || url.trim()===""){
        alert("please fill these fields..")
        return;
    }

    let obj={
        name,
        description,
        price,
        url
    }
    if(update!==null){
        productData[update]=obj;
        update=null;
        localStorage.setItem("products",JSON.stringify(productData))
    }else{
        productData.push(obj);
        localStorage.setItem("products",JSON.stringify(productData))
        

    }

    
    ui();
     formDiv.style.display="none";
    console.log(productData)
    form.reset();
    


})

let updateElement=(naam)=>{
    
    formDiv.style.display="flex";
   let product = productData.find(elem => elem.name === naam);
    update = productData.findIndex(elem => elem.name === naam);

    form[0].value=product.name;
    form[1].value=product.description;
    form[2].value=product.price;
    form[3].value=product.url;
}

let deleteElement=(index)=>{
    productData.splice(index,1);
    localStorage.setItem("products",JSON.stringify(productData))
     
    ui();

}

