console.log("Infografía de Pantys cargada correctamente");

// Smooth scroll para navegación (opcional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animación de entrada para elementos cuando aparecen en viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar las tarjetas
document.querySelectorAll('.info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Centrar automáticamente la imagen del medio en el carrusel al hacer scroll
const timelineContainer = document.querySelector('.timeline-container');
const timelineItems = document.querySelectorAll('.timeline-item');

if (timelineContainer && timelineItems.length > 0) {
    setTimeout(() => {
        const middleItem = timelineItems[2];
        if (middleItem) {
            const containerWidth = timelineContainer.offsetWidth;
            const itemLeft = middleItem.offsetLeft;
            const itemWidth = middleItem.offsetWidth;
            const scrollPosition = itemLeft - (containerWidth / 2) + (itemWidth / 2);
            
            timelineContainer.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
        }
    }, 100);
}

// Prevenir que el hover se quede pegado en dispositivos táctiles
if ('ontouchstart' in window) {
    document.querySelectorAll('.info-card').forEach(card => {
        let isExpanded = false;
        
        card.addEventListener('touchstart', function(e) {
            if (!isExpanded) {
                e.preventDefault();
                this.style.height = '837px';
                isExpanded = true;
            } else {
                this.style.height = '585px';
                isExpanded = false;
            }
        });
    });
}