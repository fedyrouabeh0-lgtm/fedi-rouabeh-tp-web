// chaque nombre = valeur d'une unité dans l'unité de base
const unites = {
  Longueur: { "Mètre": 1, "Kilomètre": 1000, "Centimètre": 0.01, "Mile": 1609.344 },
  Masse: { "Kilogramme": 1, "Gramme": 0.001, "Tonne": 1000, "Livre": 0.45359237 },
  "Température": { "Celsius": 1, "Fahrenheit": 1, "Kelvin": 1 },
  Devises: { "Dinar (TND)": 1, "Euro (EUR)": 3.3526, "Dollar (USD)": 3.0816 }
};

const $ = id => document.getElementById(id);

function remplir(liste, noms) {
  liste.textContent = "";
  noms.forEach(nom => liste.add(new Option(nom)));
}

function changerCategorie() {
  const noms = Object.keys(unites[$("categorie").value]);
  remplir($("de"), noms);
  remplir($("vers"), noms);
  $("vers").selectedIndex = 1;
  convertir();
}

function temperature(x, de, vers) {
  let c = x;
  if (de === "Fahrenheit") c = (x - 32) * 5 / 9;
  if (de === "Kelvin") c = x - 273.15;
  if (vers === "Fahrenheit") return c * 9 / 5 + 32;
  if (vers === "Kelvin") return c + 273.15;
  return c;
}

function convertir() {
  const texte = $("valeur").value.trim().replace(",", ".");
  const x = Number(texte);
  if (texte === "" || !Number.isFinite(x)) {
    $("resultat").textContent = texte === "" ? "—" : "Nombre invalide";
    return;
  }
  const cat = $("categorie").value;
  const de = $("de").value;
  const vers = $("vers").value;
  const r = cat === "Température"
    ? temperature(x, de, vers)
    : x * unites[cat][de] / unites[cat][vers];
  $("resultat").textContent = r.toLocaleString("fr-FR", { maximumFractionDigits: 4 }) + " " + vers;
}

remplir($("categorie"), Object.keys(unites));
$("categorie").onchange = changerCategorie;
$("valeur").oninput = convertir;
$("de").onchange = convertir;
$("vers").onchange = convertir;
$("inverser").onclick = function () {
  const temp = $("de").value;
  $("de").value = $("vers").value;
  $("vers").value = temp;
  convertir();
};
changerCategorie();
