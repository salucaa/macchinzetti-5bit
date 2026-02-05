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