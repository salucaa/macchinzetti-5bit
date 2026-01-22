<!-- per madare email ad una mail predefinita-->
<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // PULIZIA E VALIDAZIONE DEI DATI
    $email = filter_input(INPUT_POST, "email", FILTER_SANITIZE_EMAIL);
    $messaggio = htmlspecialchars($_POST["messaggio"]); // Pulizia base

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "<h2>Email non valida!</h2>";
        exit;
    }

    // ---- CONFIGURA   EMAIL ----
    $destinatario = "sj.ramos@mail.scuole.vda.it";  // TODO : inserire la mail della azienda
    $oggetto = "Nuovo messaggio dal sito";

    // Corpo del messaggio ricevuto
    $testo_email = "Hai ricevuto un nuovo messaggio dal sito:\n\n";
    $testo_email .= "Email del mittente: $email\n";
    $testo_email .= "Messaggio:\n$messaggio\n";

    // Intestazioni
    $headers = "From: no-reply@iltuosito.com\r\n";
    $headers .= "Reply-To: $email\r\n";

    // Invio email
    if (mail($destinatario, $oggetto, $testo_email, $headers)) {
        echo "<h2>Messaggio inviato con successo!</h2>";
        echo "Grazie mille per il tuo contributo ❤️";
    } else {
        echo "<h2>Errore durante l'invio dell'email.</h2>";
    }

} else {
    echo "Accesso non valido.";
}
?>
