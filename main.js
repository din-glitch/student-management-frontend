const apiUrl = "http://localhost:8080/students";

// Fetch and display all students
fetch(apiUrl)
  .then(response => response.json())
  .then(students => {
    const table = document.getElementById("studentTable");

    students.forEach(student => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      `;

      table.appendChild(row);
    });
  });

// Delete student by ID
function deleteStudent(id) {
  fetch(`${apiUrl}/${id}`, {
    method: 'DELETE'
  })
  .then(() => {
    alert("Student deleted successfully!");
    location.reload();
  });
}
