// Esperar a que todo el documento HTML esté cargado
document.addEventListener("DOMContentLoaded", () => {

    // --- 1. LÓGICA DEL AUDIO ---
    const bgMusic = document.getElementById("bg-music");

    if (bgMusic) {
        // Bajamos un poco el volumen para que no asuste al entrar (opcional, de 0.0 a 1.0)
        bgMusic.volume = 0.5; 

        const startAudio = () => {
            // Intentamos reproducir el audio
            let playPromise = bgMusic.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    // ¡Éxito! La música está sonando. 
                    // Removemos los "escuchadores" de clics para que no se ejecute esta función con cada clic que des en la página.
                    document.body.removeEventListener('click', startAudio);
                    document.body.removeEventListener('touchstart', startAudio);
                    console.log("Música iniciada correctamente.");
                }).catch(error => {
                    // Si el navegador aún lo bloquea, lo atrapamos aquí para que no salga el error rojo feo en la consola.
                    console.log("Esperando un clic válido del usuario para iniciar la música...");
                });
            }
        };

        // Escuchamos el primer clic o toque en la pantalla
        document.body.addEventListener('click', startAudio);
        document.body.addEventListener('touchstart', startAudio);
    }

    // --- 2. LÓGICA DEL CONTADOR ---
    const countDownDate = new Date("Jul 09, 2026 08:00:00").getTime();
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl && hoursEl && minutesEl && secondsEl) {
        const x = setInterval(function() {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.innerText = days < 10 ? "0" + days : days;
            hoursEl.innerText = hours < 10 ? "0" + hours : hours;
            minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
            secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;

            if (distance < 0) {
                clearInterval(x);
                // Opcional: Puedes poner texto de "¡Llegó el día!" aquí si quieres
            }
        }, 1000);
    }

    // --- 3. LÓGICA DEL CARRUSEL Y BOTONES ---
    const slides = document.querySelectorAll('.slide');
    const btn3A = document.getElementById('btn-3a');
    const btn3B = document.getElementById('btn-3b');
    let currentSlide = 0;
    let carouselTimer;

    function startCarousel() {
        clearInterval(carouselTimer); 
        carouselTimer = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlides();
        }, 3000); // Cambia cada 3 segundos
    }

    function stopCarousel() {
        clearInterval(carouselTimer);
    }

    function updateSlides() {
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    function handleGroupButtonClick(btn, slideIndex) {
        if (!btn) return; // Validación por si el botón no existe
        
        if (btn.classList.contains('active')) {
            // Si ya está presionado, lo deseleccionamos y el carrusel sigue
            btn.classList.remove('active');
            startCarousel();
        } else {
            // Quitamos la clase 'active' de ambos botones
            if (btn3A) btn3A.classList.remove('active');
            if (btn3B) btn3B.classList.remove('active');
            
            // Ponemos activo el botón clicado
            btn.classList.add('active');
            
            // Detenemos el carrusel y mostramos la foto correspondiente
            stopCarousel();
            currentSlide = slideIndex;
            updateSlides();
        }
    }

    // Asignar eventos a los botones si existen
    if (btn3A) btn3A.addEventListener('click', () => handleGroupButtonClick(btn3A, 0));
    if (btn3B) btn3B.addEventListener('click', () => handleGroupButtonClick(btn3B, 1));

    // Iniciar el carrusel al cargar la página
    if (slides.length > 0) {
        startCarousel();
    }
});

// --- 4. LÓGICA DEL MODAL ---
// Estas funciones se dejan fuera del DOMContentLoaded porque en tu HTML se llaman directamente desde un onclick="" (ej. onclick="openModal('grupoA')")

const alumnos = {
    grupoA: ["Renata Aurora Alcala Duron", "Samantha Jacirene Alcorta Villaseñor", "Sebastian Andrade Becerra", "Mauricio Andres Becerra Villafaña", "Naely Ixchel Burgos Sanchez", "Evelyn Yazmin Curiel Soto", "Andre Emiliano Corona Castillo", "Joaquin Alfredo Espinosa Barajas", "Dulce Maria Flores Padron", "Raul Hazael Flores Villalobos", "Gabriel Isaac Garcia Guerrero", "Oliver Rolando Garcia Juarez", "Hector Oziel Gutierrez Navarro", "Christopher Emanuel Hernandez Estrada", "Anyela Johana Hernandez Melendez", "Eduardo Antonio Hernandez Venegas", "Valeria Mancilla Saucillo", "Oscar Samuel Martinez Gonzalez", "Diego Ivan Murrieta Andrade", "Andre Lucciano Padilla Gonzalez", "Diego Andres Perez Guzman", "Aislinn Valentina Perez Quiroga", "Abril Alejandra Piña Romero", "Abigail Pulido Magaña", "Gael Alejandro Ramirez Vargas", "Cynthia Amairany Rocha Almanza", "Isabella Sanchez Hernandez", "Gabriel Alexander Torres Torres", "Saulo Miguel Villegas Mancilla"],
    grupoB: ["Gisselle Naomi Amezquita Reyes", "Paulina Abigail Bermudez Ramirez", "Arturo Israel Carrera Castañeda", "Maria Fernanda Castro Martinez", "Alejandro Cervera Tecla", "Julio Sebastian Chagoyan Alfaro", "Pablo Andres Cuevas Briseño", "Mia Naomi Espejel Dominguez", "Aaron Diaz Perez", "Christian Gomez Rivera", "Diana Nicole Granados Cervera", "Felipe Miztli Gutierrez Delgado", "Santiago Hurtado Carlos", "Eliseo Victoriano Hurtado Solis", "Samantha Jantes Calvillo", "Miguel Angel Lopez Martinez", "Luis Mateo Martinez Gallegos", "Luisa Fernanda Moctezuma Ochoa", "Michelle Nailea Orozco Mora", "Victoria Abril Perez De Leon", "Alan Fernando Ponce Cabrera", "Leonardo Alexander Prado Rosas", "Jimena Sofia Ramirez Ortiz", "Santiago Ramirez Rivera", "Nayla Montserrat Rios Garcia", "Karol Valentina Rocha Manzano", "Diego Gabriel Sanchez Corona", "Mariana Sanchez Gonzalez", "Luis Alejandro Sanchez Soto", "Miguel Angel Solis Cortes", "Jonas Esau Venegas Barron"]
};

function openModal(grupo) {
    const modal = document.getElementById('student-modal');
    const modalContent = document.getElementById('modal-content-bg');
    const studentList = document.getElementById('student-list');
    const modalTitle = document.getElementById('modal-title');

    if (!modal || !modalContent || !studentList || !modalTitle) return;

    studentList.innerHTML = ''; // Limpiar lista

    if (grupo === 'grupoA') {
        modalTitle.textContent = 'Lista de Alumnos - 3-A';
        modalContent.style.backgroundImage = "linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('media/3a.jpg')";
    } else {
        modalTitle.textContent = 'Lista de Alumnos - 3-B';
        modalContent.style.backgroundImage = "linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('media/3b.jpg')";
    }

    modalContent.style.backgroundSize = "cover";
    modalContent.style.backgroundPosition = "center";

    // Llenar lista
    if (alumnos[grupo]) {
        alumnos[grupo].forEach(alumno => {
            const li = document.createElement('li');
            li.textContent = alumno;
            studentList.appendChild(li);
        });
    }

    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('student-modal');
    if (modal) modal.style.display = 'none';
}

// Cerrar modal al hacer clic afuera
window.onclick = function(event) {
    const modal = document.getElementById('student-modal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
};