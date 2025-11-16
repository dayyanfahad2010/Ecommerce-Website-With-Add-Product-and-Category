let categoryName=document.getElementById("inputName")
let categoryImage=document.getElementById("image")
let categoryDiv=document.getElementById("categories")
let categorybutton=document.getElementById("submit")
let categoryData=JSON.parse(localStorage.getItem("category"))||[]
window.onload=()=>{
    let data=JSON.parse(localStorage.getItem("category"))
    if(data){
        data.forEach(element => {
            let div=document.createElement("div");
            div.id=element.name;
            let img=document.createElement("img");
            let p=document.createElement("p");
            p.textContent=element.name;
            img.src=element.img;
            div.classList.add("categoryDiv")
            div.append(img,p);
            categoryDiv.appendChild(div)
        })
    }
    let products=JSON.parse(localStorage.getItem("products"))
    if(products){
        products.forEach(element => {
            let div=document.createElement("div");
            div.class=element.category;
            let img=document.createElement("img");
            let name=document.createElement("p");
            let price=document.createElement("p");
            let details=document.createElement("p");
            name.textContent=element.name;
            price.textContent=`Price: ${element.price} Rs`;
            details.textContent=element.details;
            img.src=element.img;
            div.classList.add("productDiv")
            div.append(img,name,details,price);
            productDiv.appendChild(div)
        });
    }
    
}

try{
    categorybutton.onclick=function(e){
        let p=document.getElementById("categoryPara")
        console.log(categoryImage.value);
        let data=JSON.parse(localStorage.getItem("category"))||[]
        
        e.preventDefault()
        if(categoryName.value!=data.name){
            let category={
                name:categoryName.value,
                img:categoryImage.value
            }
            categoryData.push(category)
            localStorage.setItem("category",JSON.stringify(categoryData))
        }
        else{
            // let p=document.createElement("p")
            p.textContent="Category Is Exists"
            
        }
    }
}
catch{
    console.log("error");
}

let productName=document.getElementById("productname")
let productDetails=document.getElementById("productdetails")
let productImg=document.getElementById("productImg")
let productPrice=document.getElementById("productprice")
let productButton=document.getElementById("submitProduct")
let productDiv=document.getElementById("products")
let productData=JSON.parse(localStorage.getItem("products"))||[]
let select=document.getElementById("select")

if(window.location.pathname.endsWith('/addproduct.html')){
    window.onload=()=>{
        let data=JSON.parse(localStorage.getItem("category"))
        data.forEach((element)=>{
            let option=document.createElement("option")
            option.textContent=element.name;
            option.value=element.name;
            select.appendChild(option);  
        })
    }
}
try{
    productButton.onclick=function(e){
        console.log(productImg.value);
        console.log(select.value);
        
        e.preventDefault()
        let product={
            name:productName.value,
            details:productDetails.value,
            price:productPrice.value,
            category:select.value,
            img:productImg.value
        }
        productData.push(product)
        localStorage.setItem("products",JSON.stringify(productData))
    }
}
catch {
    console.log("error");
}

categoryDiv.addEventListener('click',(event)=>{
    const clickedBtn=event.target;
    
    let clickedDivId=document.getElementById(clickedBtn)
    console.log(clickedBtn.id);
    if(clickedBtn.id){
        let products=JSON.parse(localStorage.getItem("products"))
        productDiv.innerHTML=''
        products.forEach(element => {
            if(element.category===clickedBtn.id){
                let div=document.createElement("div");
                let img=document.createElement("img");
                let name=document.createElement("p");
                let price=document.createElement("p");
                let details=document.createElement("p");
                name.textContent=element.name;
                price.textContent=`Price: ${element.price} Rs`;
                details.textContent=element.details;
                img.src=element.img;
                div.classList.add("productDiv")
                div.append(img,name,details,price);
                productDiv.appendChild(div)
            }
        });
        if(!productDiv.innerHTML){
            let p=document.createElement("p")
            p.textContent="No Product found"
            productDiv.appendChild(p)
        }
    }
})

function showAllProducts(){
    let products=JSON.parse(localStorage.getItem("products"))
    productDiv.innerHTML=''
    products.forEach(element => {
        let div=document.createElement("div");
        let img=document.createElement("img");
        let name=document.createElement("p");
        let price=document.createElement("p");
        let details=document.createElement("p");
        name.textContent=`${element.name}`;
        price.textContent=`Price: ${element.price} Rs`;
        details.textContent=` ${element.details} `;
        img.src=element.img;
        div.classList.add("productDiv")
        div.append(img,name,details,price);
        productDiv.appendChild(div)
    })
}