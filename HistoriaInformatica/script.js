document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener todos los botones de la línea del tiempo
    const timelineEvents = document.querySelectorAll('.timeline-event');

    // 2. Obtener todos los botones de cierre y modales
    const closeButtons = document.querySelectorAll('.close-btn');
    const modals = document.querySelectorAll('.modal');

    // --- Lógica para Abrir Modal ---
    timelineEvents.forEach(button => {
        button.addEventListener('click', () => {
            // Cierra cualquier modal abierto antes de abrir el nuevo (buena práctica)
            modals.forEach(m => m.classList.remove('active')); 

            // Obtener el año clave del botón
            const year = button.getAttribute('data-year');
            
            // Construir el ID del modal esperado (Ejemplo: 'modal-1943')
            const targetModalId = `modal-${year}`; 
            const targetModal = document.getElementById(targetModalId);

            // Si el modal existe, lo mostramos (la clase 'active' lo hace visible)
            if (targetModal) {
                targetModal.classList.add('active');
            }
        });
    });

    // --- Lógica para Cerrar Modal ---
    // 1. Con el botón 'x'
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const parentModal = button.closest('.modal');
            if (parentModal) {
                parentModal.classList.remove('active');
            }
        });
    });

    // 2. Al hacer clic fuera de él (en el fondo)
    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            // Se asegura de que el clic fue en el fondo del modal, no en su contenido
            if (event.target === modal) { 
                modal.classList.remove('active');
            }
        });
    });
});