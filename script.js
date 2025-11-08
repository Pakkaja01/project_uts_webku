function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");

  // Login dummy (tanpa database)
  if (username === "admin" && password === "1234") {
    window.location.href = "portfolio.html"; // arahkan ke halaman portofolio
  } else {
    errorMsg.textContent = "Username atau password salah!";
    errorMsg.style.color = "red";
  }
}
