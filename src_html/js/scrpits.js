// Rileva il tema preferito dal browser
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (prefersDarkScheme) {
    document.body.classList.add("dark-mode");
} else {
    document.body.classList.add("light-mode");
}

// Bottone per cambiare manualmente il tema
const toggleButton = document.getElementById('toggleTheme');
toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');
});
