(() => {
  const inputEmail = document.getElementById("email"),
    inputPassword = document.getElementById("password"),
    submitButton = document.getElementById("submit"),
    messageBox = document.getElementById("message");
  let login;

  submitButton.addEventListener(("click"), e => {
    e.preventDefault();
    try {
      if (inputEmail.value === "admin@example.com" && inputPassword.value === "password") {
        login = true;
        throw "Welcome back, Admin!";
      } else if (inputEmail.value === "" || inputPassword.value === "") {
        login = false;
        throw "You seem to have forgotten your username and password.";
      } else {
        login = false;
        throw "That email and password doesn't seem to be right. Try again.";
      }
    } catch (error) {
      messageBox.className = login ? "text-success" : "text-danger";
      messageBox.textContent = error;
      inputEmail.value = "";
      inputPassword.value = "";
    }
  });
})();