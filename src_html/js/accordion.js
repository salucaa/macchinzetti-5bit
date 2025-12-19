// accordion.js
document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".dept-header, .sub-header");

  headers.forEach(header => {
    header.style.cursor = "pointer";

    const children = header.nextElementSibling;
    if (children && (children.classList.contains("sub-dept") || children.tagName === "UL")) {
      children.style.display = "none"; // Nascondi all’inizio
    }

    header.addEventListener("click", () => {
      if (!children) return;

      if (children.style.display === "none" || children.style.display === "") {
        children.style.display = "block";
      } else {
        children.style.display = "none";
      }
    });
  });
});
