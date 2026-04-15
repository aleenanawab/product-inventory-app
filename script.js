const API = "https://fakestoreapi.com/products"

const grid = document.getElementById("productGrid")
const form = document.getElementById("productForm")
const loading = document.getElementById("loading")
const categoryFilter = document.getElementById("categoryFilter")

let products = []

// FETCH PRODUCTS

async function fetchProducts(){

loading.classList.remove("hidden")

try{

const res = await fetch(API)
products = await res.json()

renderProducts(products)

}catch(err){

alert("Error loading products")

}

loading.classList.add("hidden")

}

fetchProducts()

// RENDER PRODUCTS

function renderProducts(list){

grid.innerHTML=""

list.forEach(product=>{

const card=document.createElement("div")

const cheap = product.price < 20

card.className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition"

card.innerHTML=`

<img src="${product.image}"
class="h-40 mx-auto object-contain mb-4">

<h3 class="font-bold mb-2">${product.title}</h3>

<p class="text-sm text-gray-400 mb-2">
${product.description.substring(0,80)}...
</p>

<p class="${cheap ? 'text-green-400 font-bold' : 'text-yellow-400'}">
$${product.price}
</p>

<p class="text-xs text-gray-500 mb-3">
${product.category}
</p>

<div class="flex gap-2">

<button onclick="editProduct(${product.id})"
class="bg-yellow-500 px-3 py-1 rounded">
Edit
</button>

<button onclick="deleteProduct(${product.id})"
class="bg-red-600 px-3 py-1 rounded">
Delete
</button>

</div>

`

grid.appendChild(card)

})

}

// ADD PRODUCT

form.addEventListener("submit", async e=>{

e.preventDefault()

const newProduct = {

title: document.getElementById("title").value,
price: document.getElementById("price").value,
description: document.getElementById("description").value,
image: document.getElementById("image").value,
category: document.getElementById("category").value

}

try{

const res = await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(newProduct)

})

const data = await res.json()

products.push(data)

renderProducts(products)

form.reset()

}catch{

alert("Error adding product")

}

})

// DELETE PRODUCT

async function deleteProduct(id){

await fetch(`${API}/${id}`,{

method:"DELETE"

})

products = products.filter(p=>p.id!==id)

renderProducts(products)

}

// EDIT PRODUCT

async function editProduct(id){

const product = products.find(p=>p.id===id)

const newTitle = prompt("Edit title", product.title)

if(!newTitle) return

await fetch(`${API}/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
title:newTitle
})

})

product.title = newTitle

renderProducts(products)

}

// FILTER BY CATEGORY

categoryFilter.addEventListener("change",()=>{

const value = categoryFilter.value

if(value==="all"){
renderProducts(products)
return
}

const filtered = products.filter(p=>p.category===value)

renderProducts(filtered)

})
