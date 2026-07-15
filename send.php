<?php

if($_SERVER["REQUEST_METHOD"] == "POST"){

$nom = $_POST['nom'];
$prenom = $_POST['prenom'];
$email = $_POST['email'];
$telephone = $_POST['telephone'];
$ville = $_POST['ville'];
$pays = $_POST['pays'];
$categorie = $_POST['categorie'];

$destinataire = "acadar243@gmail.com";

$sujet = "Nouvelle candidature ACADAR Talent Awards";

$message = "
Nom : $nom

Prénom : $prenom

Email : $email

Téléphone : $telephone

Ville : $ville

Pays : $pays

Catégorie : $categorie
";

$headers = "From: $email";

$mail_envoye = mail(
$destinataire,
$sujet,
$message,
$headers
);

if($mail_envoye){

echo "
<script>
alert('Candidature envoyée avec succès.');
window.location='index.html';
</script>
";

}else{

echo "
<script>
alert('Erreur lors de l\\'envoi.');
history.back();
</script>
";

}

}
?>