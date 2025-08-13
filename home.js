'use strict';


const slider = function () {
    const slides = document.querySelectorAll('.slide');
    const dotContainer = document.querySelector('.dots'); // Select the dot container

    let curSlide = 0;
    const maxSlide = slides.length;
    let autoSlideInterval;

    // --- Dot Functionality ---

    // Function to dynamically create the dots
    const createDots = function () {
        slides.forEach(function (_, i) {
            dotContainer.insertAdjacentHTML(
                'beforeend',
                `<button class="dots__dot" data-slide="${i}"></button>`
            );
        });
    };

    // Function to highlight the active dot
    const activateDot = function (slide) {
        document.querySelectorAll('.dots__dot').forEach(dot => 
            dot.classList.remove('dots__dot--active')
        );
        document.querySelector(`.dots__dot[data-slide="${slide}"]`)
            .classList.add('dots__dot--active');
    };

    // --- Core Slider Functionality ---

    // Function to move to a specific slide
    const goToSlide = function (slide) {
        slides.forEach((s, i) => {
            s.style.transform = `translateX(${100 * (i - slide)}%)`;
        });
        activateDot(slide); // Activate the correct dot whenever the slide changes
    };

    // Function to go to the next slide
    const nextSlide = function () {
        curSlide = (curSlide + 1) % maxSlide; // Simple logic to loop back to the start
        goToSlide(curSlide);
    };

    // Function to start the auto-sliding
    const startAutoSlide = function() {
        // Change slide every 5 seconds (5000 milliseconds)
        autoSlideInterval = setInterval(nextSlide, 5000); 
    };

    // --- Event Handlers ---

    // Dot click event
    dotContainer.addEventListener('click', function (e) {
        if (e.target.classList.contains('dots__dot')) {
            const { slide } = e.target.dataset;
            goToSlide(slide);
            clearInterval(autoSlideInterval); // Stop auto-sliding on user interaction
        }
    });

    // Keyboard arrows event
    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') {
                 curSlide = (curSlide - 1 + maxSlide) % maxSlide;
                 goToSlide(curSlide);
            }
            clearInterval(autoSlideInterval); // Stop auto-sliding on user interaction
        }
    });

    // --- Initialization ---
    const init = function () {
        createDots();      // Create the dots
        goToSlide(0);      // Go to the first slide (which also activates the first dot)
        startAutoSlide();  // Start the auto-sliding
    };
    init();
};

slider();


