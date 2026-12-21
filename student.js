
// Get HTML elements
let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const subjectInput = document.getElementById("subject");
const table = document.getElementById("studentTable");
const submitBtn = document.getElementById("submitBtn");

// CREATE AND UPDATE STUDENT
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = nameInput.value.trim();
    let roll = rollInput.value.trim();
    let subject = subjectInput.value.trim();

    if (!name || !roll || !subject) {
        alert("Please fill all fields!");
        return;
    }

    // Check duplicate roll number
    let duplicate = students.some((student, index) =>
        student.roll.toLowerCase() === roll.toLowerCase()
        && index !== editIndex
    );

    if (duplicate) {
        alert("Roll number already exists!");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        subject: subject
    };

    if (editIndex === -1) {
        students.push(student);
        alert("Student added successfully!");
    } else {
        students[editIndex] = student;
        alert("Student updated successfully!");

        editIndex = -1;
        submitBtn.textContent = "Submit";
    }

    saveData();
    displayStudents();
    form.reset();
});


// READ AND DISPLAY STUDENTS
function displayStudents() {

    table.innerHTML = "";

    students.forEach((student, index) => {

        let row = document.createElement("tr");

        // Name column
        let nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        // Roll number column
        let rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        // Subject column
        let subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;

        // Actions column
        let actionsCell = document.createElement("td");

        // Edit button
        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = function() {
            editStudent(index);
        };

        // Delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteStudent(index);
        };

        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(rollCell);
        row.appendChild(subjectCell);
        row.appendChild(actionsCell);

        table.appendChild(row);
    });
}


// EDIT STUDENT
function editStudent(index) {

    let student = students[index];

    nameInput.value = student.name;
    rollInput.value = student.roll;
    subjectInput.value = student.subject;

    editIndex = index;

    submitBtn.textContent = "Update";
}


// DELETE STUDENT
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        if (editIndex === index) {
            editIndex = -1;
            form.reset();
            submitBtn.textContent = "Submit";

        } else if (editIndex > index) {
            editIndex--;
        }

        saveData();
        displayStudents();

        alert("Student deleted successfully!");
    }
}


// SAVE DATA TO LOCAL STORAGE
function saveData() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}


// DISPLAY SAVED STUDENTS WHEN PAGE LOADS
displayStudents();
