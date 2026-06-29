const bookingForm = document.querySelector("#bookingForm");
const formNote = document.querySelector("#formNote");
const dateInput = bookingForm?.querySelector('input[name="date"]');

if (dateInput) {
  const today = new Date();
  const offset = today.getTimezoneOffset() * 60000;
  dateInput.min = new Date(today.getTime() - offset).toISOString().slice(0, 10);
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(bookingForm);
  const name = data.get("name");
  const service = data.get("service");
  const date = data.get("date");
  const time = data.get("time");
  const message = data.get("message") || "Sin mensaje adicional";

  const text = [
    "Hola Buhonisimo Chile, quiero reservar una hora.",
    `Nombre: ${name}`,
    `Servicio: ${service}`,
    `Fecha: ${date}`,
    `Hora preferida: ${time}`,
    `Detalle: ${message}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/56932553250?text=${encodeURIComponent(text)}`;
  formNote.textContent = "Solicitud lista. Se abrirá WhatsApp para confirmar disponibilidad.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
