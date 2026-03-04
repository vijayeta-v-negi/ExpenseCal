const form = document.getElementById("form");
const list = document.getElementById("list");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const resetBtn = document.getElementById("resetBtn");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

let data = JSON.parse(localStorage.getItem("financeData")) || [];
let editId = null;

/* ===== SAVE TO LOCAL STORAGE ===== */
function saveData(){
    localStorage.setItem("financeData", JSON.stringify(data));
}

/* ===== RENDER ===== */
function render(){
    list.innerHTML = "";
    const filter = document.querySelector('input[name="filter"]:checked').value;

    const filtered = data.filter(item => 
        filter === "all" || item.type === filter
    );

    filtered.forEach(item => {
        const li = document.createElement("li");
        li.className = item.type;

        li.innerHTML = `
            <span>${item.description} - $${item.amount.toFixed(2)}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editItem(${item.id})">Edit</button>
                <button class="delete-btn" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });

    updateSummary();
}

/* ===== UPDATE SUMMARY ===== */
function updateSummary(){
    const income = data.filter(i => i.type==="income")
                       .reduce((acc,i)=>acc+i.amount,0);

    const expense = data.filter(i => i.type==="expense")
                        .reduce((acc,i)=>acc+i.amount,0);

    totalIncome.textContent = "$"+income.toFixed(2);
    totalExpense.textContent = "$"+expense.toFixed(2);
    balance.textContent = "$"+(income-expense).toFixed(2);
}

/* ===== ADD / UPDATE ===== */
form.addEventListener("submit", e=>{
    e.preventDefault();

    const desc = description.value.trim();
    const amt = parseFloat(amount.value);

    if(!desc || isNaN(amt) || amt<=0) return alert("Enter valid data");

    if(editId){
        data = data.map(item => 
            item.id===editId ? {...item, description:desc, amount:amt, type:type.value} : item
        );
        editId=null;
    }else{
        data.push({
            id:Date.now(),
            description:desc,
            amount:amt,
            type:type.value
        });
    }

    saveData();
    render();
    form.reset();
});

/* ===== EDIT ===== */
function editItem(id){
    const item = data.find(i=>i.id===id);
    description.value = item.description;
    amount.value = item.amount;
    type.value = item.type;
    editId=id;
}

/* ===== DELETE ===== */
function deleteItem(id){
    data = data.filter(i=>i.id!==id);
    saveData();
    render();
}

/* ===== RESET ===== */
resetBtn.addEventListener("click", ()=>{
    form.reset();
    editId=null;
});

/* ===== FILTER ===== */
document.querySelectorAll('input[name="filter"]').forEach(radio=>{
    radio.addEventListener("change", render);
});

render();