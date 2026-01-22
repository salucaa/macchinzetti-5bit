
document.addEventListener("DOMContentLoaded", () => {
    const headers = document.querySelectorAll('.dept-header');

    headers.forEach(header => {
        header.addEventListener("click", () => {
            const list = header.nextElementSibling;
            const icon = header.querySelector('.toggle-icon');
            
            // Toggle della lista
            if (list.style.display === "block") {
                list.style.display = "none";
                icon.textContent = "+";
            } else {
                list.style.display = "block";
                icon.textContent = "-";
            }
        });
    });
});