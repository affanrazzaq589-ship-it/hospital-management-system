let patients = JSON.parse(localStorage.getItem("patients")) || [];
const list = document.getElementById("patientList");

document.getElementById("patientForm").addEventListener("submit", function(e){
  e.preventDefault();

  const patient = {
    name: patient_name.value,
    age: age.value,
    disease: disease.value
  };

  patients.push(patient);
  localStorage.setItem("patients", JSON.stringify(patients));
  render();
  this.reset();
});

function render() {s
  list.innerHTML = "";
  patients.forEach((p) => {
    list.innerHTML += `
      <div class="card">
        Name: ${p.name} | Age: ${p.age} | Disease: ${p.disease}
      </div>`;
  });
}

render();
