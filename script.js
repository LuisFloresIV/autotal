// Año dinámico en el footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Menú móvil
const navbarToggle = document.getElementById("navbarToggle");
const navbarMobile = document.getElementById("navbarMobile");

if (navbarToggle && navbarMobile) {
    navbarToggle.addEventListener("click", () => {
        const isOpen = navbarMobile.style.display === "flex";
        navbarMobile.style.display = isOpen ? "none" : "flex";
    });

    // Cerrar menú al dar clic en un link
    navbarMobile.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbarMobile.style.display = "none";
        });
    });
}

// Scroll suave para enlaces internos (por si el navegador no lo soporta nativo)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId.startsWith("#") && targetId.length > 1) {
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});

// Manejo simple del formulario de contacto
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = contactForm.nombre.value.trim();
        const telefono = contactForm.telefono.value.trim();
        const zona = contactForm.zona.value.trim();
        const servicio = contactForm.servicio.value;
        const fecha = contactForm.fecha.value;
        const hora = contactForm.hora.value;

        if (!nombre || !telefono || !zona || !servicio || !fecha || !hora) {
            formMessage.textContent = "Por favor, completa todos los campos marcados con *.";
            formMessage.classList.remove("form-message--success");
            formMessage.classList.add("form-message--error");
            return;
        }

        // Aquí podrías conectar con un backend / email / WhatsApp API.
        // Por ahora solo mostramos un mensaje de éxito.
        formMessage.textContent = "¡Gracias! Hemos recibido tu solicitud. Te contactaremos por WhatsApp para confirmar.";
        formMessage.classList.remove("form-message--error");
        formMessage.classList.add("form-message--success");

        // Limpiar formulario después de unos segundos (opcional)
        setTimeout(() => {
            contactForm.reset();
        }, 1500);
    });
}
// Poner la fecha de hoy por defecto en el campo "fecha"
const fechaInput = document.getElementById("fecha");

if (fechaInput) {
    const hoy = new Date();
    
    // sumar un día
    hoy.setDate(hoy.getDate() + 1);

    const year = hoy.getFullYear();
    const month = String(hoy.getMonth() + 1).padStart(2, "0");
    const day = String(hoy.getDate()).padStart(2, "0");

    const fechaManana = `${year}-${month}-${day}`;

    fechaInput.value = fechaManana;
    fechaInput.min = fechaManana; // evita fechas pasadas, incluyendo hoy
}

// Seleccionar por defecto las 8:00 am
const selectHora = document.getElementById("hora");

if (selectHora) {
    selectHora.value = "08:00";
}

