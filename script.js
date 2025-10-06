const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const addBtn = document.getElementById('addBtn');
const employeeList = document.getElementById('employeeList');

let employees = [];
let editIndex = null;

function renderEmployees() {
    employeeList.innerHTML = '';
    employees.forEach((emp, index) => {
        const div = document.createElement('div');
        div.classList.add('employee-item');
        div.innerHTML = `
          <div class="employee-info">
            <strong>Name: ${emp.name}</strong>
            <span>Phn: ${emp.phone}</span>
          </div>
          <div class="actions">
            <button onclick="editEmployee(${index})">Edit</button>
            <button class="delete" onclick="deleteEmployee(${index})">Delete</button>
          </div>
        `;
        employeeList.appendChild(div);
    });
}

function addEmployee() {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        alert("Please enter both name and phone number");
        return;
    }

    if (editIndex !== null) {
        employees[editIndex] = { name, phone };
        editIndex = null;
        addBtn.textContent = 'Add Employee';
    } else {
        employees.push({ name, phone });
    }

    nameInput.value = '';
    phoneInput.value = '';
    renderEmployees();
}

function editEmployee(index) {
    nameInput.value = employees[index].name;
    phoneInput.value = employees[index].phone;
    editIndex = index;
    addBtn.textContent = 'Update Employee';
}

function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        renderEmployees();
    }
}

addBtn.addEventListener('click', addEmployee);