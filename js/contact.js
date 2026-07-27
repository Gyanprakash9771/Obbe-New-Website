const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formStatus.style.display = "block";
    formStatus.style.color = "#167c36";
    formStatus.textContent =
      "Thank you. Your message has been received. We will contact you soon.";

    contactForm.reset();
  });
}