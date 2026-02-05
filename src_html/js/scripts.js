document.addEventListener("DOMContentLoaded", () => {
    /* --- 1. GESTIONE DARK MODE --- */
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;

    const enableDarkmode = () => {
        body.classList.add('darkmode');
        localStorage.setItem('theme', 'dark');
    };

    const disableDarkmode = () => {
        body.classList.remove('darkmode');
        localStorage.setItem('theme', 'light');
    };

    // Inizializzazione Tema
    if (localStorage.getItem('theme') === 'dark') enableDarkmode();

    if (themeSwitch) {
        themeSwitch.addEventListener("click", () => {
            body.classList.contains('darkmode') ? disableDarkmode() : enableDarkmode();
        });
    }

    /* --- 2. NAVBAR & SCROLL EFFECT --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- 3. LOGICA RICERCA (Vetrina) --- */
    const searchInput = document.querySelector('.input'); // Selettore aggiornato
    const cards = document.querySelectorAll('.grid-container .card');
    const noResultsMsg = document.getElementById('no-results');

    if (searchInput && cards.length > 0) {
        searchInput.addEventListener('input', () => {
            const searchText = searchInput.value.toLowerCase().trim();
            let hasResults = false;

            cards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const content = card.innerText.toLowerCase();

                if (title.includes(searchText) || content.includes(searchText)) {
                    card.style.display = "flex";
                    hasResults = true;
                } else {
                    card.style.display = "none";
                }
            });

            if (noResultsMsg) noResultsMsg.style.display = hasResults ? "none" : "block";
        });
    }

    /* --- 4. ACCORDEON (FAQ) --- */
    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const icon = question.querySelector('.toggle-icon');
            
            // Chiudi gli altri
            document.querySelectorAll(".faq-item").forEach(other => {
                if (other !== item) {
                    other.classList.remove("active");
                    const otherIcon = other.querySelector('.toggle-icon');
                    if(otherIcon) otherIcon.classList.remove('open');
                }
            });

            item.classList.toggle("active");
            if(icon) icon.classList.toggle('open');
        });
    });

    /* --- 5. DONAZIONI --- */
    const customInput = document.getElementById('custom-price');
    const customLink = document.getElementById('custom-donor-link');
    const basePaypalUrl = "https://www.paypal.me/tuolink";

    if (customInput && customLink) {
        customInput.addEventListener('input', () => {
            const val = customInput.value;
            customLink.href = val > 0 ? `${basePaypalUrl}/${val}` : basePaypalUrl;
        });
    }
});
// NAVBAR
const navbar = document.getElementById('myNavbar');
const topActions = document.querySelector('.top-actions');
const trigger = document.getElementById('nav-trigger');

let lastScrollTop = 0;
const scrollThreshold = 100; // Pixel dopo i quali la nav sparisce

// 1. Nascondi al caricamento o allo scroll
window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > scrollThreshold) {
        navbar.classList.add('hidden');
        topActions.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
        topActions.classList.remove('hidden');
    }
    lastScrollTop = scrollTop;
});

// 2. Mostra quando il mouse entra nell'area trigger
trigger.addEventListener('mouseenter', () => {
    navbar.classList.remove('hidden');
    topActions.classList.remove('hidden');
});

// 3. Mantieni visibile se il mouse è sopra la navbar stessa
navbar.addEventListener('mouseenter', () => {
    navbar.classList.remove('hidden');
    topActions.classList.remove('hidden');
});

// 4. (Opzionale) Nascondi di nuovo se il mouse esce e siamo a metà pagina
navbar.addEventListener('mouseleave', () => {
    if (window.pageYOffset > scrollThreshold) {
        navbar.classList.add('hidden');
        topActions.classList.add('hidden');
    }
});

 


function setView(viewType) {
    const container = document.querySelector('.grid-container');
    const btnGrid = document.getElementById('btn-grid');
    const btnList = document.getElementById('btn-list');

    if (viewType === 'list') {
        container.classList.add('list-view'); // Attiva lo stile verticale
        btnList.classList.add('active');
        btnGrid.classList.remove('active');
    } else {
        container.classList.remove('list-view'); // Torna alla griglia 3x3
        btnGrid.classList.add('active');
        btnList.classList.remove('active');
    }
}
// TODO:separare in file diversi
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hambourger_menu');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    // Toggle menu al click
    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        
        // Blocca lo scroll del body quando il menu è aperto
        body.style.overflow = isActive ? 'hidden' : '';

        // Cambia l'icona da barre a X
        const icon = hamburger.querySelector('i');
        if (isActive) {
            icon.classList.remove('fa-bars-staggered');
            icon.classList.add('fa-xmark');
            hamburger.style.transform = 'rotate(90deg)';
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
            hamburger.style.transform = 'rotate(0deg)';
        }
    });

    // Chiudi il menu cliccando su un link (utile per navigazione interna)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            body.style.overflow = '';
        });
    });
});