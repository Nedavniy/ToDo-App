let input = document.querySelector('#todo-input');
let button = document.querySelector('#todo-add');
let toDoList = document.querySelector('#todo-list');

// Get value from input field
function getInputValue(input) {
    return input.value;
}

// Create a new task element with toggle and delete functionality
function addTask(text) {
    const li = document.createElement("li");
    li.classList.add("todo__item"); 
    li.textContent = text;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "×"; 
    deleteBtn.classList.add("todo__delete");
    li.appendChild(deleteBtn);

    // Toggle 'done' class on task click, ignore delete button
    li.addEventListener('click', function (e) {
        if (e.target !== deleteBtn) li.classList.toggle("done");
    });

    // Remove task on delete button click
    deleteBtn.addEventListener("click", () => li.remove());

    toDoList.appendChild(li);
}

// Add task on button click if input is not empty
button.addEventListener("click", () => {
    const text = getInputValue(input).trim();
    if (text) {
        addTask(text);
        input.value = "";
    }
});