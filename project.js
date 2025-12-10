
const toggleMenu = document.getElementById("menu-toggle");
const menu = document.querySelector("nav ul");

toggleMenu.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Select button and the output paragraphs
const btn = document.getElementById("firstbtn");
const outputs = document.querySelectorAll(".output");

// Add click event
btn.addEventListener("click", () => {

  // Biodata info you want to show
  const biodata = [
    "Country of Residence: Nigeria",
    "Telephone: +234 08123456789",
    "Hobby: Coding & Designing"
  ];

  // Loop through outputs and assign text
  outputs.forEach((el, index) => {
    el.textContent = biodata[index];
  });
});

const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Stop the form from submitting

  // Get field values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation rules
  if (name === "") {
    formMsg.textContent = "Please enter your name.";
    formMsg.style.color = "red";
    return;
  }

  // Email format check using RegEx
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.style.color = "red";
    return;
  }

  if (message.length < 10) {
    formMsg.textContent = "Message must be at least 10 characters long.";
    formMsg.style.color = "red";
    return;
  }

  // Success message
  formMsg.textContent = "Message sent successfully! 🎉";
  formMsg.style.color = "green";

  // Reset form fields
  form.reset();
});


