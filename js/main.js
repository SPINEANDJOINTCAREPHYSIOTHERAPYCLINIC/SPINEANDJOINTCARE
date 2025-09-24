// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// WhatsApp Contact Form
const form = document.getElementById('contact-form');
form.addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;
  const whatsappNumber = "919448924061"; // WhatsApp Business +91
  const text = `Name: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  form.reset();
  document.getElementById('status').textContent = "Opening WhatsApp...";
});
