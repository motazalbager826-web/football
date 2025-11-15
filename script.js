// Navbar Shadow عند التمرير
window.addEventListener('scroll', function(){
    const header = document.getElementById('header');
    if(window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

// Navbar Active Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 70;
        if(scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
});

// Contact Form إرسال رسمي
document.getElementById('clubContactForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('responseMessage').textContent = "تم إرسال طلبك بنجاح! سيتم التواصل معك قريبًا.";
    this.reset();
});

// Carousel للأخبار
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let index = 0;

function updateCarousel() {
    const width = track.children[0].getBoundingClientRect().width + 30;
    track.style.transform = `translateX(${-index * width}px)`;
}
prevBtn.addEventListener('click', () => { index = (index>0)? index-1:track.children.length-1; updateCarousel(); });
nextBtn.addEventListener('click', () => { index = (index<track.children.length-1)? index+1:0; updateCarousel(); });
setInterval(()=>{ index=(index<track.children.length-1)?index+1:0; updateCarousel(); },5000);
