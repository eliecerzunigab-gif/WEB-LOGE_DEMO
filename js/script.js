// Variables globales
let currentImageIndex = 0;
let images = [];
const imagesPerLoad = 6;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar componentes
    initNavigation();
    initGallery();
    initModal();
    initForm();
    initAnimations();
    setMinDates();
});

// Navegación responsive
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'var(--shadow)';
        }
    });
}

// Galería de imágenes
function initGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    const loadMoreBtn = document.getElementById('loadMore');
    
    if (!galleryGrid) return;
    
    // Lista de imágenes disponibles
    images = [
        'Imagenes/WhatsApp Image 2026-04-21 at 18.51.33.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.51.34 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.51.34 (2).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.51.34.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.18 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.18 (2).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.18 (3).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.18.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.19.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.20 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.20 (2).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.20 (3).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.20.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.21 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.21.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.22 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.22.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 18.53.23.jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 19.10.36 (1).jpeg',
        'Imagenes/WhatsApp Image 2026-04-21 at 19.10.36.jpeg'
    ];
    
    // Cargar imágenes iniciales
    loadImages(0, imagesPerLoad);
    
    // Botón "Ver más"
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const currentCount = galleryGrid.children.length;
            loadImages(currentCount, imagesPerLoad);
            
            // Ocultar botón si no hay más imágenes
            if (currentCount + imagesPerLoad >= images.length) {
                loadMoreBtn.style.display = 'none';
            }
        });
    }
}

function loadImages(startIndex, count) {
    const galleryGrid = document.querySelector('.gallery-grid');
    const endIndex = Math.min(startIndex + count, images.length);
    
    for (let i = startIndex; i < endIndex; i++) {
        const imageUrl = images[i];
        const imageName = imageUrl.split('/').pop().replace('.jpeg', '').replace('WhatsApp Image ', '');
        
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item fade-in';
        galleryItem.dataset.index = i;
        
        galleryItem.innerHTML = `
            <img src="${imageUrl}" alt="Santo Bucalemu - ${imageName}" loading="lazy">
            <div class="gallery-overlay">
                <p>${imageName}</p>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openModal(i));
        galleryGrid.appendChild(galleryItem);
    }
}

// Modal de imágenes
function initModal() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');
    
    if (!modal) return;
    
    // Cerrar modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Cerrar al hacer clic fuera de la imagen
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Navegación
    prevBtn.addEventListener('click', () => navigateModal(-1));
    nextBtn.addEventListener('click', () => navigateModal(1));
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (modal.style.display === 'flex') {
            if (e.key === 'Escape') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            } else if (e.key === 'ArrowLeft') {
                navigateModal(-1);
            } else if (e.key === 'ArrowRight') {
                navigateModal(1);
            }
        }
    });
}

function openModal(index) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    currentImageIndex = parseInt(index);
    modalImage.src = images[currentImageIndex];
    modalImage.alt = `Santo Bucalemu - Imagen ${currentImageIndex + 1}`;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function navigateModal(direction) {
    currentImageIndex += direction;
    
    // Circular navigation
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    } else if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }
    
    const modalImage = document.getElementById('modalImage');
    modalImage.src = images[currentImageIndex];
    modalImage.alt = `Santo Bucalemu - Imagen ${currentImageIndex + 1}`;
}

// Formulario de reserva
function initForm() {
    const reservationForm = document.getElementById('reservationForm');
    
    if (!reservationForm) return;
    
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validación básica
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const cabinType = document.getElementById('cabinType').value;
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        
        if (!name || !email || !phone || !cabinType || !checkin || !checkout) {
            showFormMessage('Por favor, completa todos los campos obligatorios.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showFormMessage('Por favor, ingresa un correo electrónico válido.', 'error');
            return;
        }
        
        // Simular envío (en producción, aquí iría una petición AJAX)
        showFormMessage('¡Gracias por tu solicitud de reserva! Te contactaremos pronto para confirmar disponibilidad.', 'success');
        
        // Resetear formulario después de 3 segundos
        setTimeout(() => {
            reservationForm.reset();
            hideFormMessage();
        }, 5000);
    });
    
    // Validar fechas
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const tomorrow = new Date(checkinDate);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            checkoutInput.min = tomorrow.toISOString().split('T')[0];
            
            if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                checkoutInput.value = '';
            }
        });
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    // Crear o actualizar mensaje
    let messageDiv = document.querySelector('.form-message');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'form-message';
        document.querySelector('.contact-form').appendChild(messageDiv);
    }
    
    messageDiv.textContent = message;
    messageDiv.className = `form-message ${type}`;
    messageDiv.style.display = 'block';
    
    // Estilos según tipo
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
    } else {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
    }
    
    messageDiv.style.padding = '1rem';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.marginTop = '1rem';
    messageDiv.style.textAlign = 'center';
}

function hideFormMessage() {
    const messageDiv = document.querySelector('.form-message');
    if (messageDiv) {
        messageDiv.style.display = 'none';
    }
}

// Animaciones al hacer scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    document.querySelectorAll('.intro-card, .cabin-card, .activity-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });
}

// Establecer fechas mínimas en los inputs de fecha
function setMinDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todayStr = today.toISOString().split('T')[0];
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = todayStr;
        checkinInput.value = todayStr;
    }
    
    if (checkoutInput) {
        checkoutInput.min = tomorrowStr;
        checkoutInput.value = tomorrowStr;
    }
}

// WhatsApp functionality
function initWhatsApp() {
    // Actualizar número de WhatsApp (reemplazar XXXXXXXXX con número real)
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        // En producción, reemplazar con número real
        // link.href = link.href.replace('569XXXXXXXXX', '56912345678');
    });
}

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Inicializar WhatsApp
initWhatsApp();