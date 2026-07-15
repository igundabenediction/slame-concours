// =============================
// ACADAR TALENT AWARDS 2026
// script.js
// =============================

// Génération numéro candidat

function genererNumeroCandidat() {

const date = new Date();

const annee = date.getFullYear();

const mois = String(date.getMonth() + 1).padStart(2, "0");

const jour = String(date.getDate()).padStart(2, "0");

const aleatoire = Math.floor(Math.random() * 9000) + 1000;

return `ACADAR-${annee}${mois}${jour}-${aleatoire}`;

}

// =============================
// Aperçu Image
// =============================

function previewImage(input) {

const preview = document.getElementById("preview-image");

if (!preview || !input.files[0]) return;

const reader = new FileReader();

reader.onload = function(e) {

preview.src = e.target.result;

preview.style.display = "block";

};

reader.readAsDataURL(input.files[0]);

}

// =============================
// Aperçu Vidéo
// =============================

function previewVideo(input) {

const preview = document.getElementById("preview-video");

if (!preview || !input.files[0]) return;

const reader = new FileReader();

reader.onload = function(e) {

preview.src = e.target.result;

preview.style.display = "block";

};

reader.readAsDataURL(input.files[0]);

}

// =============================
// Aperçu Audio
// =============================

function previewAudio(input) {

const preview = document.getElementById("preview-audio");

if (!preview || !input.files[0]) return;

const reader = new FileReader();

reader.onload = function(e) {

preview.src = e.target.result;

preview.style.display = "block";

};

reader.readAsDataURL(input.files[0]);

}

// =============================
// Animation Apparition
// =============================

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

},

{

threshold: 0.2

}

);

document.querySelectorAll("section").forEach(section => {

observer.observe(section);

});

// =============================
// Formulaire
// =============================

const form = document.getElementById("inscriptionForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const numero = genererNumeroCandidat();

alert(
`Inscription enregistrée !

Numéro de candidature :
${numero}

Merci de votre participation.`
);

genererFacture(numero);

form.reset();

});

}
envoyerEmail(numero);
// =============================
// Génération Facture HTML
// =============================

function genererFacture(numero){

const nom =
document.querySelector("input[type='text']")?.value || "";

const facture = `

<!DOCTYPE html>

<html>

<head>

<title>Facture ACADAR</title>

<style>

body{
font-family:Arial;
padding:40px;
}

h1{
color:#0d3b66;
}

.box{
border:1px solid #ddd;
padding:20px;
border-radius:10px;
}

</style>

</head>

<body>

<h1>ACADAR TALENT AWARDS</h1>

<div class="box">

<p><strong>Numéro :</strong> ${numero}</p>

<p><strong>Candidat :</strong> ${nom}</p>

<p><strong>Montant :</strong> 5 000 FC</p>

<p><strong>Statut :</strong> En attente de validation</p>

</div>

</body>

</html>

`;

const win = window.open("", "_blank");

win.document.write(facture);

win.document.close();

}

// =============================
// Compteur Participation
// =============================

let compteur = localStorage.getItem("compteurCandidats");

if(!compteur){

localStorage.setItem("compteurCandidats", 0);

}

function incrementerCompteur(){

let total =
parseInt(localStorage.getItem("compteurCandidats"));

total++;

localStorage.setItem("compteurCandidats", total);

}

// =============================
// Horloge événement
// =============================

function countdown(){

const cible =
new Date("June 26, 2026 14:00:00").getTime();

const maintenant =
new Date().getTime();

const difference = cible - maintenant;

if(difference < 0){

return;

}

const jours =
Math.floor(difference / (1000*60*60*24));

const heures =
Math.floor((difference % (1000*60*60*24))
/ (1000*60*60));

const minutes =
Math.floor((difference % (1000*60*60))
/ (1000*60));

const secondes =
Math.floor((difference % (1000*60))
/ 1000);

const compteurElement =
document.getElementById("countdown");

if(compteurElement){

compteurElement.innerHTML =

`${jours}j
${heures}h
${minutes}m
${secondes}s`;

}

}

setInterval(countdown,1000);

// =============================
// Bouton Retour Haut
// =============================

const btnTop =
document.createElement("button");

btnTop.innerHTML = "↑";

btnTop.id = "btnTop";

document.body.appendChild(btnTop);

btnTop.style.position = "fixed";
btnTop.style.bottom = "20px";
btnTop.style.right = "20px";
btnTop.style.width = "50px";
btnTop.style.height = "50px";
btnTop.style.borderRadius = "50%";
btnTop.style.border = "none";
btnTop.style.background = "#ffd700";
btnTop.style.cursor = "pointer";
btnTop.style.fontSize = "22px";
btnTop.style.display = "none";
btnTop.style.zIndex = "9999";

window.addEventListener("scroll", () => {

if(window.scrollY > 300){

btnTop.style.display = "block";

}else{

btnTop.style.display = "none";

}

});

btnTop.addEventListener("click", () => {

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// =============================
// Message bienvenue
// =============================

window.addEventListener("load", () => {

console.log(
"ACADAR TALENT AWARDS 2026 chargé avec succès."
);

});
function envoyerEmail(numero){
genererFacture(numero);

envoyerEmail(numero);

form.reset();
const nom =
document.querySelector("input[type='text']").value;

const email =
document.querySelector("input[type='email']").value;

emailjs.send(
"SERVICE_ID",
"TEMPLATE_ID",
{
numero_candidat: numero,
nom: nom,
email: email
}
)
.then(function(){

alert("Email envoyé avec succès.");

})
.catch(function(error){

console.log(error);

});

}
function genererFacture(numero){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

doc.setFontSize(20);

doc.text("ACADAR TALENT AWARDS",20,20);

doc.setFontSize(12);

doc.text("Numero : "+numero,20,40);

doc.text("Montant : 5000 FC",20,50);

doc.text("Statut : Recu",20,60);

doc.save("Facture-"+numero+".pdf");

}
const videoInput =
document.querySelector('input[accept="video/*"]');

if(videoInput){

videoInput.addEventListener("change",function(){

const file = this.files[0];

if(file){

const tailleMax =
50 * 1024 * 1024;

if(file.size > tailleMax){

alert(
"Video trop volumineuse."
);

this.value="";

}

}

});

}
const email =
document.querySelector('input[type="email"]').value;

if(localStorage.getItem(email)){

alert("Adresse déjà utilisée");

return;

}

localStorage.setItem(email,true);
const videoInput = document.querySelector('input[name="video"]');

if(videoInput){

videoInput.addEventListener("change", function(){

const file = this.files[0];

if(!file) return;

const tailleMax = 50 * 1024 * 1024;

if(file.size > tailleMax){

alert("La vidéo dépasse 50 Mo.");

this.value = "";

}

});

}