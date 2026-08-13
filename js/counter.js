const counters = document.querySelectorAll(".about-box h3");

counters.forEach(counter => {

    let count = 0;

    const target = parseInt(counter.innerText);

    const update = () => {

        count++;

        counter.innerText = count + "+";

        if (count < target) {

            requestAnimationFrame(update);

        }

    };

    update();

});