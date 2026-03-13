let token = null;

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    token = data.token;
    document.getElementById("auth-section").style.display = "none";
    document.getElementById("translate-section").style.display = "block";
  } else {
    alert("Login failed");
  }
}

async function translate() {
  const dish = document.getElementById("dish").value;
  const fromCuisine = document.getElementById("fromCuisine").value;
  const toCuisine = document.getElementById("toCuisine").value;

  const res = await fetch("http://localhost:5000/api/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({ dish, fromCuisine, toCuisine })
  });

  const data = await res.json();

  document.getElementById("result").innerHTML =
    "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
}
