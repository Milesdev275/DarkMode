const button = document.getElementById("toggle-theme");

button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkModeAtivo = document.body.classList.contains("dark-mode");

    button.innerHTML = `${darkModeAtivo ? " Light Mode" : " Dark Mode"}`;
});