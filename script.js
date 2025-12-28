const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const colors = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
    "#7c3aed",
    "#ea580c",
    "#0891b2"
];

function addTask(){
    if(taskInput.value === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskInput.value}</span>
        <button onclick="this.parentElement.remove()">🗑</button>
    `;
    taskList.appendChild(li);
    taskInput.value = "";
}

function changeBg(){
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = randomColor;
}