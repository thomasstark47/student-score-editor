const tbody = document.getElementById("student-list");


function calcTotal(student) {
  return Number(student.participation) +
         Number(student.quiz) +
         Number(student.midterm) +
         Number(student.final) +
         Number(student.project1) +
         Number(student.project2);
}

function calcGrade(total) {
    if(total >= 80){
        return "A";
    } else if(total >= 70){
        return "B";
    } else if(total >= 60){
        return "C";
    } else if(total >= 50){
        return "D";
    } else {
        return "F";
    }
}
function renderTable() {
  tbody.innerHTML = "";

students.forEach((student, index) => {
const total = calcTotal(student);
const grade = calcGrade(total);

const tr = document.createElement("tr");
tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td class="editable" data-index="${index}" data-field="participation">${student.participation}</td>
      <td class="editable" data-index="${index}" data-field="quiz">${student.quiz}</td>
      <td class="editable" data-index="${index}" data-field="midterm">${student.midterm}</td>
      <td class="editable" data-index="${index}" data-field="final">${student.final}</td>
      <td class="editable" data-index="${index}" data-field="project1">${student.project1}</td>
      <td class="editable" data-index="${index}" data-field="project2">${student.project2}</td>
      <td>${total}</td>
      <td>${grade}</td>
`;
tbody.appendChild(tr);
});
}

tbody.addEventListener("click", (e) => {
  const cell = e.target.closest(".editable");
  if (!cell) return;                      
  if (cell.querySelector("input")) return;
  startEdit(cell);
});

function startEdit(cell) {
  const index = Number(cell.dataset.index);
  const field = cell.dataset.field; 

  const input = document.createElement("input");
  input.type = "number";
  input.min = 0;
  input.max = 50;
  input.className = "form-control form-control-sm";
  input.value = students[index][field];

  cell.textContent = "";
  cell.appendChild(input);
  input.focus();
  input.select();

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      renderTable();
      return;
    }

    if (e.key === "Enter") {
      const raw = input.value.trim();
      const value = Number(raw);

      if (raw === "" || !Number.isInteger(value) || value < 0 || value > 50) {
        input.classList.add("is-invalid");
        return;
      }

      students[index][field] = value;
      renderTable();                 
    }
  });
}

renderTable();