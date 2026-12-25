const form = document.getElementById("form");
const info = document.getElementById("info");

function valeur(id) {
  return document.getElementById(id).value.trim();
}

// date d'aujourd'hui au format AAAA-MM-JJ (heure locale)
const d = new Date();
const aujourdhui = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.getElementById("date").min = aujourdhui;

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const n = Number(valeur("personnes"));
  let erreur = "";

  if (valeur("nom").length < 3) erreur = "Le nom doit contenir au moins 3 caractères.";
  else if (!/^\d{8}$/.test(valeur("tel").replace(/\s/g, ""))) erreur = "Le téléphone doit contenir 8 chiffres.";
  else if (!valeur("date") || valeur("date") < aujourdhui) erreur = "Choisissez une date à partir d’aujourd’hui.";
  else if (!Number.isInteger(n) || n < 1 || n > 20) erreur = "Choisissez entre 1 et 20 personnes.";

  info.style.color = erreur ? "#c62828" : "#1b7f3b";
  info.textContent = erreur || "Formulaire valide. Démonstration : la réservation n’est pas envoyée.";
});
