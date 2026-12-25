const form = document.getElementById("form");
const champ = document.getElementById("tache");
const liste = document.getElementById("liste");

// charger les tâches enregistrées
let taches = JSON.parse(localStorage.getItem("taches") || "[]");

function afficher() {
  liste.textContent = "";
  taches.forEach(function (t, i) {
    const li = document.createElement("li");
    const coche = document.createElement("input");
    const texte = document.createElement("span");
    const supprimer = document.createElement("button");

    coche.type = "checkbox";
    coche.checked = t.fini;
    texte.textContent = t.texte;
    supprimer.textContent = "Supprimer";
    if (t.fini) li.className = "fini";

    coche.onchange = function () { t.fini = coche.checked; afficher(); };
    supprimer.onclick = function () { taches.splice(i, 1); afficher(); };

    li.append(coche, texte, supprimer);
    liste.append(li);
  });

  const reste = taches.filter(t => !t.fini).length;
  document.getElementById("compteur").textContent = "Tâches restantes : " + reste;
  localStorage.setItem("taches", JSON.stringify(taches));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const texte = champ.value.trim();
  if (texte === "") return;
  taches.push({ texte: texte, fini: false });
  champ.value = "";
  afficher();
});

afficher();
