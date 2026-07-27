
      const products = [
        {
          id:1,
          name: "Wireless Headphones",
          price: 2499,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
        },
        {
          id:2,
          name: "Smart Watch",
          price: 5999,
          quantity: 2,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
        },
        {
              id:3,
          name: "Running Shoes",
          price: 3299,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
        },
        {
              id:4,
          name: "Leather Backpack",
          price: 1899,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
        },
        {
              id:5,
          name: "Bluetooth Speaker",
          price: 1799,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop"
        },
        {
              id:6,
          name: "Sunglasses",
          price: 899,
          quantity: 2,
          image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop"
        },
        {
              id:7,
          name: "Coffee Mug",
          price: 349,
          quantity: 3,
          image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=300&fit=crop"
        },
        {
          id:8,
          name: "Denim Jacket",
          price: 2999,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&h=300&fit=crop"
        },
        {
          id:9,
          name: "Yoga Mat",
          price: 999,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300&h=300&fit=crop"
        },
      ];




let localCartItem =
  JSON.parse(localStorage.getItem("cartData")) || [];
  console.log("localCartItem",localCartItem);


  function showProduct(){

    const product = document.getElementById("product-list")

    product.innerHTML = ""; 

    products.forEach((e)=>{

      product.innerHTML += `
      
      <div class="card" style="width: 25rem;">
    <img src="${e.image}" class="card-img-top" alt="${e.img}">
    <div class="card-body">
      <h5 class="card-title">${e.name}</h5>
      <p>₹${e.price}</p>
  <button 
              class="btn btn-primary" 
              onclick="AddCart(${e.id})">
              Add Cart
            </button> 
            
            <button 
              class="btn btn-warning" 
              onclick="editBtn(${e.id})">
             Edit
            </button> 

            <button 
              class="btn btn-danger" 
              onclick="deleteCart(${e.id})">
             remove
            </button> 
            
            </div>
    </div>

      `

    })


  }


  showProduct();


  function AddCart(id){

    try{

      let product = localCartItem.find((p)=>p.id===id);

      if(product){

        product.qty++;

      }else{

        product = products.find((p)=>p.id===id);
  
      if(!product){
  
      return alert("Product not found");
      }
  
  
      localCartItem.push({...product,qty:1});


      }

        localStorage.setItem(
      "cartData",
      JSON.stringify(localCartItem)
    );


      alert("Product Added Successfully")
      update();
     

    }catch(error){

      console.log(error);

    }
    

  }


  const update =()=>{

localStorage.setItem("cartData", JSON.stringify(localCartItem));
    console.log(localStorage.getItem("cartData"))

  }

function showCatModal(){

  const modalElement = document.getElementById("cartModal");

  const modal = new bootstrap.Modal(modalElement);

  modal.show();
  updateData();

}


function updateData(){


  try{

    const table = document.getElementById("table");


    table.innerHTML = "";

    localCartItem.forEach((e)=>{

      table.innerHTML += `
      
       <tr>
        
        <td>${e.id}</td>
        <td><img src="${e.image}" class = "img-fluid" height="35px" width="35px"></td>
        
        <td>${e.name}</td>

        <td>${(e.price * e.qty)}</td>
        <td>

        <div class ="d-flex gap-2">
        <button class = "btn btn-danger" onclick="decrease(${e.id})"> - </button>
        
        ${e.qty}
        <button class="btn btn-success" onclick="increase(${e.id})">+</button>
        </div>
    
       
        </td>

        <td>

        <button class = "btn btn-danger" onclick="remove(${e.id})">remove</button>
        
        </td>
        
     
      

        </div>
        </td>
        </tr>


      `
    })
  }catch(error){
    console.log(error)
  }
}


function increase(id){

  try{

    const product = localCartItem.find((p)=>p.id===id);

    if(product){

      product.qty++;
    }

    updateData();

   total()
   update();

  }catch(error){
    console.log(error)
  }
} 


function decrease(id){

  try{

    const product = localCartItem.find((p)=>p.id === id);

    if(product && product.qty > 1){

      product.qty--;
    }

    else{

      localCartItem.splice(product,1)
    }

    update();
    updateData();
    total();


  }catch(error){
    console.log(error)
  }
}


function remove(id){

  localCartItem = localCartItem.filter((p)=>p.id !==id);

  update();
  updateData();
  total();
}

function total(id){

  const total = document.getElementById("total");

  total.innerHTML = "";

  const TotalA = localCartItem.reduce((a,c)=>{

    return (a+=c.price *c.qty);
  },0)


  console.log(TotalA);

  total.innerHTML += `<h4>₹${(TotalA / 100).toFixed(2)}</h4>`;
}


function checkout(){


  if(localCartItem.length === 0){
    return alert("Your cart empty")
  }

  alert("Order Successfully");

  localCartItem = [];

  updateData();
  update();
  total();
}


function deleteCart(id) {

  const index = products.findIndex((p) => p.id == id);

  if (index !== -1) {

    products.splice(index, 1);

    showProduct();


  }
  alert("Product Deleted Successfully");

}  


function productAdded(){

  const addProduct = document.getElementById("formModal")

  let modal = new bootstrap.Modal(addProduct)

  modal.show();
 

}

document.getElementById("formModal").addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const img = document.getElementById("productImage").value.trim();


    if(!name || !price || !img){

      alert("Product detail required")
    }


    const newProduct = {
    id: Date.now().toString(),
    name: name,
    price: Number(price) * 100,
    image: img
};

    products.push({...newProduct});

    console.log("all Product ",products);

    alert("product added successfully");


    showProduct();
  
});


function editBtn(id){


  try{


    const updataModalCart = document.getElementById("editItem");

    const modal = new bootstrap.Modal(updataModalCart);

    modal.show();

    const product = products.find((p)=>p.id === id);


    if(!product){

    return  alert("product not found")
    }

    let index = products.findIndex((p)=>p.id === id);


    if(index === -1){

      return alert("product not found")
    }

    document.getElementById("editProductName").value = product.name;
    document.getElementById("editProductPrice").value = product.price / 100;
    document.getElementById("editProductImage").value = product.image


    const F = document.getElementById("editModal")


    F.onsubmit = function(e){

      e.preventDefault();


  let name =  document.getElementById("editProductName").value;

  let price = document.getElementById("editProductPrice").value;
 
    let img = document.getElementById("editProductImage").value;


    products[index] ={
      ...products[index],

       name: name,
  price: Number(price) * 100,
  image: img
    };

    showProduct();
   modal.hide();
    alert("Product update successfully")
}
showProduct();


  }catch(error){
    console.log(error);
  }

}
