let cartn= [];
const addtocartButton=document.querySelectorAll(".add-card");
const cartcount=document.getElementById("cart-count");
const cartsidebar=document.getElementById("cart-sidebar");
const cartitem=document.getElementById("cart-items");
const carttotal=document.getElementById("cart-total");
const closecart=document.getElementById("close-cart");

document.getElementById("cart-link").addEventListener('click', (e)=>{
    e.preventDefault();
    cartsidebar.classList.add('visible');
    rendercart();
});
closecart.addEventListener('click', () =>{
cartsidebar.classList.remove('visible');
});
addtocartButton.forEach((btn,index) =>{
 btn.addEventListener('click', () =>{
    const Product={
        id:index + 1,
        name:`product ${index + 1}`,
        price:(10 + index * 5)
    };
    cartn.push(Product);
    cartcount.textContent=cartn.length;
    rendercart();
 });   
});
function rendercart(){
    cartitem.innerHTML="";
    let total=0;
    cartn.forEach((item, i) =>{
        total+=item.price;
        const li=document.createElement('li');
        li.innerHTML=`
           ${item.name} - $${item.price.toFixed(2)}
           <button onclick="removeItem(${i})">🗑️</button>
        `;
        cartitem.appendChild(li);
    });
    carttotal.textContent=total.toFixed(2);
}
function removeItem(index){
cartn.splice(index,1);
cartcount.textContent=cartn.length;
rendercart();
}
document.addEventListener('DOMContentLoaded', () =>{
const searchBox=document.getElementById("search-box");
const productcart=document.querySelectorAll(".product-card");
searchBox.addEventListener('input', () =>{
  const query=searchBox.value.toLowerCase();
  productcart.forEach(card =>{
    const productName=card.querySelector('h2').textContent.toLowerCase();
    if(productName.includes(query)){
        card.style.display='block';
    }else{
        card.style.display='none';
    }
  })
});
});
