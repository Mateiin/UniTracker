// src/models/Materia.js

export default class Materia {
    /**
     * @param {number} id 
     * @param {string} nombre 
     * @param {number} anio 
     * @param {Object} requisitos - { paraCursar: { regulares: [], aprobadas: [] }, paraFinal: [] }
     */
    constructor(id, nombre, anio, requisitos) {
        this.id = id;
        this.nombre = nombre;
        this.anio = anio;
        
        // Estructura de requisitos basada en tu PDF
        this.reqs = {
            paraCursar: {
                regulares: requisitos.paraCursar?.regulares || [], // Columna "Cursadas"
                aprobadas: requisitos.paraCursar?.aprobadas || []  // Columna "Para Cursar Aprobadas"
            },
            paraFinal: requisitos.paraFinal || [] // Columna "P/Rendir"
        };

        this.estado = 'pendiente'; // pendiente, cursando, regular, aprobada
        this.nota = null;
        this.intentosDisponibles = 4;

        // Semáforos visuales
        this.habilitadaParaCursar = false;
        this.habilitadaParaFinal = false;
    }

    // --- ACCIONES ---
    cursar() { if (this.habilitadaParaCursar) this.estado = 'cursando'; }
    regularizar() { if (this.estado === 'cursando') this.estado = 'regular'; }
    abandonar() { this.estado = 'pendiente'; }
    
    aprobar(nota) {
        // Solo dejamos aprobar si cumple los requisitos de final
        if (this.habilitadaParaFinal) {
            this.estado = 'aprobada';
            this.nota = nota;
        } else {
            alert("No puedes asentar la nota: Debes aprobar las correlativas de final primero.");
        }
    }

    rendirMal() {
        if (this.intentosDisponibles > 0) this.intentosDisponibles--;
        if (this.intentosDisponibles === 0) {
            this.estado = 'pendiente';
            this.intentosDisponibles = 4;
            alert(`Te quedaste sin intentos en ${this.nombre}. A recursar.`);
        }
    }

    // --- CÁLCULO DE ESTADO ---
    actualizarEstado(todasLasMaterias) {
        // 1. CHEQUEO: ¿PUEDO CURSAR?
        // Debo tener las "Regulares" en estado regular o superior
        const cumpleRegulares = this.reqs.paraCursar.regulares.every(id => {
            const m = todasLasMaterias.find(mat => mat.id === id);
            return m && (m.estado === 'regular' || m.estado === 'aprobada');
        });

        // Debo tener las "Aprobadas" (columna del medio) aprobadas
        const cumpleAprobadasCursada = this.reqs.paraCursar.aprobadas.every(id => {
            const m = todasLasMaterias.find(mat => mat.id === id);
            return m && m.estado === 'aprobada';
        });

        this.habilitadaParaCursar = cumpleRegulares && cumpleAprobadasCursada;

        // 2. CHEQUEO: ¿PUEDO RENDIR FINAL?
        // Debo tener las de la columna "P/Rendir" aprobadas
        const cumpleAprobadasFinal = this.reqs.paraFinal.every(id => {
            const m = todasLasMaterias.find(mat => mat.id === id);
            return m && m.estado === 'aprobada';
        });
        
        // También debo estar regular en esta materia (o cursándola si es promoción, pero asumamos regular)
        this.habilitadaParaFinal = cumpleAprobadasFinal;
    }
}