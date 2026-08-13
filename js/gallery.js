const images = document.querySelectorAll(".gallery img");

images.forEach(image => {

    image.addEventListener("click", () => {

        window.open(image.src);

    });

});