document.getElementById("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const doctor = document.getElementById("doctor").value;
  const date = document.getElementById("date").value;
  const confirmation = document.getElementById("confirmation");

  confirmation.innerHTML = `✅ Thank you, <strong>${name}</strong>! Your appointment with <strong>${doctor}</strong> on <strong>${date}</strong> has been booked successfully.`;
  this.reset();
  confirmation.style.color = "#0077b6";
  confirmation.style.marginTop = "20px";
});
