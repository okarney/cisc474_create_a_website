// const button = document.getElementById("revealName");

document.getElementById("revealName").addEventListener("click", () => {
    document.getElementById("name").textContent = "Olivia";
});

document.getElementById("revealMajor").addEventListener("click", () => {
    document.getElementById("major").textContent = "Computer Science + Applied Mathematics";
});

document.getElementById("revealGrad").addEventListener("click", () => {
    document.getElementById("grad").textContent = "Spring 2026";
});