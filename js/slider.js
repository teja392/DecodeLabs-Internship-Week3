const testimonials = document.querySelectorAll(".testimonial-card");

let current = 0;

function showSlide(index) {

    testimonials.forEach((card) => {

        card.style.display = "none";

    });

    testimonials[index].style.display = "block";

}

if (testimonials.length > 0) {

    showSlide(current);

    setInterval(() => {

        current++;

        if (current >= testimonials.length) {

            current = 0;

        }

        showSlide(current);

    }, 3000);

}