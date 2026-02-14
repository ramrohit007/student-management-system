let students = [];
const modal = document.getElementById('modal');
const studentForm = document.getElementById('studentForm');

// Toggle Modal
document.getElementById('addStudentBtn').onclick = () => modal.style.display = 'flex';
document.getElementById('closeModal').onclick = () => modal.style.display = 'none';

// Add Student
studentForm.onsubmit = (e) => {
    e.preventDefault();
    
    const newStudent = {
        id: Date.now(),
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value
    };

    students.push(newStudent);
    updateTable();
    studentForm.reset();
    modal.style.display = 'none';
};

// Update Table UI
function updateTable() {
    const tbody = document.getElementById('studentBody');
    tbody.innerHTML = '';
    
    students.forEach(student => {
        tbody.innerHTML += `
            <tr>
                <td>#${student.id.toString().slice(-4)}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td><button onclick="deleteStudent(${student.id})" style="color:red; border:none; background:none; cursor:pointer;">Delete</button></td>
            </tr>
        `;
    });
    
    document.getElementById('studentCount').innerText = students.length;
}

function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    updateTable();
}