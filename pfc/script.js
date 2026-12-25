const signes = ["✊", "✋", "✌️"];
let vous = 0;
let ordi = 0;

function jouer(moi) {
  if (vous === 5 || ordi === 5) return; // partie terminée

  const pc = Math.floor(Math.random() * 3);
  let texte;

  if (moi === pc) {
    texte = "Égalité !";
  } else if ((moi - pc + 3) % 3 === 1) {
    vous++;
    texte = "Vous gagnez la manche !";
  } else {
    ordi++;
    texte = "L’ordinateur gagne la manche.";
  }

  if (vous === 5) texte = "🎉 Vous avez gagné la partie !";
  if (ordi === 5) texte = "L’ordinateur a gagné la partie.";

  afficher(signes[moi] + " " + signes[pc], texte);
}

function rejouer() {
  vous = 0;
  ordi = 0;
  afficher("❓ ❓", "Faites votre choix.");
}

function afficher(choix, texte) {
  document.getElementById("vous").textContent = vous;
  document.getElementById("ordi").textContent = ordi;
  document.getElementById("choix").textContent = choix;
  document.getElementById("resultat").textContent = texte;
}
