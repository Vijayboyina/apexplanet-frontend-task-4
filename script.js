/* ===== SECTION SWITCHING ===== */
function show(section){
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(section).classList.add("active");
}

/* ===== TO-DO LIST ===== */
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask(){
    let task = document.getElementById("taskInput").value;
    if(task==="") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
    document.getElementById("taskInput").value = "";
}

function loadTasks(){ displayTasks(); }

function displayTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let list = document.getElementById("taskList");

    list.innerHTML = "";
    tasks.forEach((task,index)=>{
        list.innerHTML += `
        <li>${task}
        <button onclick="deleteTask(${index})">❌</button>
        </li>
        `;
    });
}

function deleteTask(index){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index,1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

/* ===== PRODUCTS ===== */
const products = [
{name:"Laptop",category:"electronics",price:50000,rating:4.5},
{name:"Smartphone",category:"electronics",price:20000,rating:4.2},
{name:"T-Shirt",category:"clothing",price:500,rating:3.8},
{name:"Jeans",category:"clothing",price:1200,rating:4.0},
{name:"Running Shoes",category:"shoes",price:3000,rating:4.3}
];

function displayProducts(list){
    const container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p=>{
        container.innerHTML += `
        <div class="card">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p>Price: ₹${p.price}</p>
        <p>Rating: ⭐ ${p.rating}</p>
        </div>
        `;
    });
}

function applyFilters(){
    let category = document.getElementById("category").value;
    let sort = document.getElementById("sort").value;

    let filtered = products.filter(p => category==="all" ? true : p.category===category);

    if(sort==="priceLow") filtered.sort((a,b)=>a.price-b.price);
    if(sort==="priceHigh") filtered.sort((a,b)=>b.price-a.price);
    if(sort==="rating") filtered.sort((a,b)=>b.rating-a.rating);

    displayProducts(filtered);
}

displayProducts(products);

