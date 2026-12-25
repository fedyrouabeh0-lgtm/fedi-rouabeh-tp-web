const form = document.getElementById("form");
const info = document.getElementById("info");

form.addEventListener("submit", function (e) {
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let erreur = "";

  if (nom.length < 3) erreur = "Le nom doit contenir au moins 3 caractères.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erreur = "Écrivez un email valide, par exemple nom@gmail.com.";
  else if (message.length < 10) erreur = "Le message doit contenir au moins 10 caractères.";

  if (erreur) e.preventDefault();
  info.style.color = erreur ? "#c62828" : "#1b7f3b";
  info.textContent = erreur || "Ouverture de votre application email…";
});
