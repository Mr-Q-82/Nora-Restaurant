// ============ SLIDER ============
let currentSlide = 0
function moveSlider(index) {
    currentSlide = index
    const wrapper = document.getElementById('slider-wrapper')
    wrapper.style.transform = `translateX(${-index * 100}%)`
    document.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index)
    })
}

function initSlider() {
    document.getElementById('slider-next').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % 3
        moveSlider(currentSlide)
    })
    document.getElementById('slider-prev').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + 3) % 3
        moveSlider(currentSlide)
    })
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3
        moveSlider(currentSlide)
    }, 3000)
}