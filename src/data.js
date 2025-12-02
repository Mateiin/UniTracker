// src/data.js
import Materia from './models/Materia.js';

// Helper para crear materias más rápido
// cReg: Para Cursar (Regulares necesarias)
// cApr: Para Cursar (Aprobadas necesarias)
// fApr: Para Final (Aprobadas necesarias)
const crear = (id, nombre, anio, cReg, cApr, fApr) => {
    return new Materia(id, nombre, anio, {
        paraCursar: { regulares: cReg, aprobadas: cApr },
        paraFinal: fApr
    });
};

export const misMaterias = [
    // --- 1ER AÑO ---
    crear(1, "Análisis Matemático I", 1, [], [], []),
    crear(2, "Álgebra y Geometría", 1, [], [], []),
    crear(3, "Física I", 1, [], [], []),
    crear(4, "Inglés I", 1, [], [], []),
    crear(5, "Lógica y Estructuras", 1, [], [], []),
    crear(6, "Algoritmos y Estructuras", 1, [], [], []),
    crear(7, "Arquitectura de Computadores", 1, [], [], []),
    crear(8, "Sist. y Procesos de Negocio", 1, [], [], []),

    // --- 2DO AÑO ---
    crear(9, "Análisis Matemático II", 2, [1, 2], [], [1, 2]),
    crear(10, "Física II", 2, [1, 3], [], [1, 3]),
    crear(11, "Ingeniería y Sociedad", 2, [], [], []), 
    crear(12, "Inglés II", 2, [4], [], [4]),
    crear(13, "Sintaxis y Semántica", 2, [5, 6], [], [5, 6]),
    crear(14, "Paradigmas de Programación", 2, [5, 6], [], [5, 6]),
    crear(15, "Sistemas Operativos", 2, [7], [], [7]),
    crear(16, "Análisis de Sistemas", 2, [6, 8], [], [6, 8]),
    
    // --- 3ER AÑO ---
    // Corregido: Economía y PyE movidas a 3ro
    crear(17, "Probabilidad y Estadística", 3, [1, 2], [], [1, 2]),
    crear(18, "Economía", 3, [], [1, 2], []),
    
    crear(19, "Bases de Datos", 3, [13, 16], [5, 6], [13, 16]),
    crear(20, "Desarrollo de Software", 3, [14, 16], [5, 6], [14, 16]),
    crear(21, "Comunicaciones de Datos", 3, [], [3, 7], []), 
    crear(22, "Análisis Numérico", 3, [9], [1, 2], [9]),
    crear(23, "Diseño de Sistemas", 3, [14, 16], [8], [14, 16]),
    
    // --- 4TO AÑO ---
    // Corregido: Legislación movida a 4to
    crear(24, "Legislación", 4, [11], [], [11]),
    
    crear(25, "Ing. y Calidad de Software", 4, [19, 20, 23], [13, 14], [19, 20, 23]),
    crear(26, "Redes de Datos", 4, [15, 21], [], [15, 21]),
    crear(27, "Investigación Operativa", 4, [17, 22], [], [17, 22]),
    crear(28, "Simulación", 4, [17], [9], [17]),
    crear(29, "Tec. para la Automatización", 4, [10, 22], [9], [10, 22]),
    crear(30, "Adm. de Recursos", 4, [18, 23], [16], [18, 23]),

    // --- 5TO AÑO ---
    crear(31, "Inteligencia Artificial", 5, [28], [17, 22], [28]),
    crear(32, "Ciencia de Datos", 5, [28], [17, 19], [28]),
    crear(33, "Sistemas de Gestión", 5, [18, 27], [23], [18, 27]),
    crear(34, "Gestión Gerencial", 5, [24, 30], [18], [24, 30]),
    crear(35, "Seguridad en Sistemas", 5, [26, 30], [20, 21], [26, 30]),
    crear(36, "Proyecto Final", 5, [25, 26, 30], [12, 20, 23], []),

    // ==========================================
    //            MATERIAS ELECTIVAS
    // ==========================================

    // --- Electivas 3er Año ---
    crear(101, "Reingeniería de Procesos (Electiva)", 3, [], [], []),
    crear(102, "Testing de Software (Electiva)", 3, [], [], []),
    // Seminario: Requiere TODAS de 1ro, 2do y 3ro aprobadas (IDs 1 al 24) para final.
    crear(103, "Seminario Integrador (Electiva)", 3, [], [], 
        [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]
    ),

    // --- Electivas 4to Año ---
    crear(104, "Enfoque Lean Ágil (Electiva)", 4, [], [], []),
    crear(105, "Programación Avanzada (Electiva)", 4, [], [], []),
    crear(106, "Sist. Soporte Decisiones (Electiva)", 4, [], [], []),

    // --- Electivas 5to Año ---
    crear(107, "BD Avanzadas (Electiva)", 5, [], [], []),
    crear(108, "Calidad en Des. Software (Electiva)", 5, [], [], []),
    crear(109, "Seguridad Informática (Electiva)", 5, [], [], []),
    crear(110, "Blockchain y Smart Contracts (Electiva)", 5, [], [], [])
];