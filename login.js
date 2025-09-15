document.getElementById("login-form").addEventListener("submit", function(event) {
  event.preventDefault(); // page reload रोकने के लिए

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMessage = document.getElementById("error-message");

  // Simple check (real project में backend से check होगा)
  if (username === "admin" && password === "12345") {
    alert("✅ Login successful!");
    window.location.href = "index.html"; // login के बाद game page पर redirect
  } else {
    errorMessage.textContent = "❌ Invalid username or password";
  }
});
