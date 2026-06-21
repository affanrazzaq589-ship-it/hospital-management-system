let patients = JSON.parse(localStorage.getItem("patients")) || [];
const list = document.getElementById("recordList");

function render() {
  list.innerHTML = "";
  patients.forEach(p => {
    list.innerHTML += `
      <div class="card">
        Name: ${p.name} | Age: ${p.age} | Disease: ${p.disease}
      </div>
    `;
  });
}

render();
