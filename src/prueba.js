// src/prueba.js
import Materia from './models/Materia.js'; // Importamos la clase

// 1. Creamos dos materias
const analisis1 = new Materia('mat-01', 'Análisis Matemático I');
const analisis2 = new Materia('mat-02', 'Análisis Matemático II');

// 2. Definimos que para hacer la II, necesitas la I (Grafo)
analisis2.agregarCorrelativa('mat-01');

// 3. Simulamos la vida universitaria
console.log("--- Inicio del Semestre ---");
console.log(`Estado actual de ${analisis1.nombre}: ${analisis1.estado}`);

// Usuario regulariza la 1
analisis1.regularizar();

// Usuario intenta rendir final y le va mal
analisis1.rendirMal();

// Usuario rinde bien
analisis1.aprobar(8);

console.log(`Estado final de ${analisis1.nombre}: ${analisis1.estado} (Nota: ${analisis1.nota})`);

// Aquí más adelante haremos la magia: Verificar si Analisis 2 se desbloquea