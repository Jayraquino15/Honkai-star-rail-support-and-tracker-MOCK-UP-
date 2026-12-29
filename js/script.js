// Previous / next buttons for the banner sliders.
document.addEventListener('DOMContentLoaded', () => {
    const next = document.getElementById('next');
    const prev = document.getElementById('prev');
    if (!next || !prev) return;

    // Only use slides that have a matching dot, since the CSS only positions those.
    const dots = document.querySelectorAll('.navigation label');
    const slides = Array.from(document.querySelectorAll('input[name="slides"]')).slice(0, dots.length);

    function move(step) {
        const current = slides.findIndex(slide => slide.checked);
        slides[(current + step + slides.length) % slides.length].checked = true;
    }

    next.addEventListener('click', () => move(1));
    prev.addEventListener('click', () => move(-1));
});
