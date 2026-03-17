const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.onclick = function () {

    if (navbar.style.display === "flex") {
        navbar.style.display = "none";
    }
    else {
        navbar.style.display = "flex";
    }

};

// Counter 

const counters = document.querySelectorAll(".counter");

function startCounter() {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const updateCounter = () => {

            const increment = target / 200;

            if (count < target) {

                count += increment;

                if (target >= 1000) {
                    counter.innerText = Math.floor(count / 1000) + "K";
                } else {
                    counter.innerText = Math.floor(count);
                }

                requestAnimationFrame(updateCounter);

            } else {

                if (target >= 1000) {
                    counter.innerText = (target / 1000) + "K+";
                } else {
                    counter.innerText = target;
                }

            }

        };

        updateCounter();

    });

}

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();
            observer.disconnect(); // run only once

        }

    });

});

observer.observe(document.querySelector(".counter-section"));