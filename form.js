const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  const errors = document.querySelectorAll(".error");
  errors.forEach((error) => (error.style.display = "none"));

  const inputs = document.querySelectorAll(".input");
  inputs.forEach((input) => input.classList.remove("error-border"));

  let isValid = true;

  if (firstName === "") {
    showError("firstNameError", "firstName");
    isValid = false;
  }

  if (lastName === "") {
    showError("lastNameError", "lastName");
    isValid = false;
  }

  if (email === "" || !email.includes("@")) {
    showError("emailError", "email");
    isValid = false;
  }

  if (password.length < 6) {
    showError("passwordError", "password");
    isValid = false;
  }

  if (password !== confirmPassword) {
    showError("confirmPasswordError", "confirmPassword");
    isValid = false;
  }

  if (!terms) {
    document.getElementById("termsError").style.display = "block";
    isValid = false;
  }

  if (isValid) {
    alert("Registration successful! Welcome, " + firstName + "!");
    form.reset();
  }
});

function showError(errorId, inputId) {
  document.getElementById(errorId).style.display = "block";
  document.getElementById(inputId).classList.add("error-border");
}
