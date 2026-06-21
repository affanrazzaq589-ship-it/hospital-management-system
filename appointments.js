let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
const list = document.getElementById("appointmentList");

document.getElementById("appointmentForm").addEventListener("submit", function(e){
  e.preventDefault();

  const appointment = {
    patient: patientName.value,
    doctor: doctor.value,
    date: date.value
  };

  appointments.push(appointment);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  render();
  this.reset();
});

function render() {
  list.innerHTML = "";
  appointments.forEach(a => {
    list.innerHTML += `
      <div class="card">
        Patient: ${a.patient} | Doctor: ${a.doctor} | Date: ${a.date}
      </div>
    `;
  });
}

render();
