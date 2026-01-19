/*
 * Funzione per il cambio Colore (Darkmode)
 */
let darkmode = localStorage.getItem('darkmode');
const themeSwitch = document.getElementById('theme-switch');

const enableDarkmode = () => {
  document.body.classList.add('darkmode');
  localStorage.setItem('darkmode', 'active');
}

const disableDarkmode = () => {
  document.body.classList.remove('darkmode');
  localStorage.setItem('darkmode', null);
}

// Applica darkmode se era attivo
if (darkmode === "active") {
  enableDarkmode();
}

// Toggle darkmode
themeSwitch.addEventListener("click", () => {
  darkmode = localStorage.getItem('darkmode');
  darkmode !== "active" ? enableDarkmode() : disableDarkmode();
});

document.addEventListener("DOMContentLoaded", () => {
    const customInput = document.getElementById('custom-price');
    const customLink = document.getElementById('custom-donor-link');
    const basePaypalUrl = "https://www.paypal.me/tuolink"; // Sostituisci con il tuo username

    customInput.addEventListener('input', () => {
        const val = customInput.value;
        if (val > 0) {
            customLink.href = `${basePaypalUrl}/${val}`;
        } else {
            customLink.href = basePaypalUrl;
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            
            // Chiude le altre FAQ aperte (opzionale, per focus singolo)
            document.querySelectorAll(".faq-item").forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove("active");
            });

            // Apre/Chiude quella cliccata
            item.classList.toggle("active");
        });
    });
});