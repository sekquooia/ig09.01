

document.addEventListener('DOMContentLoaded', () => {

    const track = document.getElementById('carouselTrack');
    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const dotsContainer = document.getElementById('carouselDots');
        const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

        let currentIndex = 0;
        const slideCount = slides.length;
        let autoSlideInterval;

        function updateSlide(index) {
            if (index < 0) {
                currentIndex = slideCount - 1;
            } else if (index >= slideCount) {
                currentIndex = 0;
            } else {
                currentIndex = index;
            }


            track.style.transform = `translateX(-${currentIndex * 100}%)`;


            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateSlide(currentIndex + 1);
                resetAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateSlide(currentIndex - 1);
                resetAutoSlide();
            });
        }

        if (dotsContainer) {
            dotsContainer.addEventListener('click', (e) => {
                const targetDot = e.target.closest('.dot');
                if (!targetDot) return;

                const slideIndex = parseInt(targetDot.getAttribute('data-slide'), 4);
                updateSlide(slideIndex);
                resetAutoSlide();
            });
        }

  
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                updateSlide(currentIndex + 1);
            }, 4000);
        }


        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        startAutoSlide();
    }
});