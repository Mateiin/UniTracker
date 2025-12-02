// src/services/StorageService.js

const CLAVE_LOCAL = 'uniTracker_progreso_v1';

export const StorageService = {
    // Guardar el estado actual de todas las materias
    guardar: (materias) => {
        // Solo guardamos lo que cambia (id, estado, nota, intentos)
        // No guardamos el nombre ni las correlativas para ahorrar espacio
        const datosMinimos = materias.map(m => ({
            id: m.id,
            estado: m.estado,
            nota: m.nota,
            intentos: m.intentosDisponibles
        }));

        localStorage.setItem(CLAVE_LOCAL, JSON.stringify(datosMinimos));
        console.log("💾 Progreso guardado localmente.");
    },

    // Cargar y aplicar los datos a tus objetos Materia
    cargar: (materias) => {
        const datosGuardados = localStorage.getItem(CLAVE_LOCAL);
        if (!datosGuardados) return false; // No había nada guardado

        const datos = JSON.parse(datosGuardados);

        datos.forEach(dato => {
            // Buscamos la materia correspondiente en tu lista
            const materia = materias.find(m => m.id === dato.id);
            if (materia) {
                materia.estado = dato.estado;
                materia.nota = dato.nota;
                materia.intentosDisponibles = dato.intentos;
            }
        });
        console.log("📂 Progreso cargado exitosamente.");
        return true;
    },

    // Borrar todo (para un botón de "Resetear Carrera")
    borrarTodo: () => {
        localStorage.removeItem(CLAVE_LOCAL);
        location.reload(); // Recargar la página para ver los cambios
    }
};