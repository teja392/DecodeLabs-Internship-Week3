const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

darkButton.style.position = "fixed";
darkButton.style.right = "30px";
darkButton.style.top = "90px";
darkButton.style.padding = "12px";
darkButton.style.borderRadius = "50%";
darkButton.style.border = "none";
darkButton.style.cursor = "pointer";
darkButton.style.zIndex = "999";

document.body.appendChild(darkButton);

darkButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});