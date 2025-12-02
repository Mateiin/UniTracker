// src/main.js
import { misMaterias } from './data.js';
import { StorageService } from './services/StorageService.js';

const contenedorPrincipal = document.getElementById('app-container');

// Cargar datos guardados
StorageService.cargar(misMaterias);

// --- CONFIGURACIÓN VISUAL ---
const ESTILOS = {
    pendiente: { border: 'border-pending', bgBadge: 'bg-pending/20', textBadge: 'text-pending', hover: 'hover:bg-gray-800' },
    cursando:  { border: 'border-cursing', bgBadge: 'bg-cursing/20', textBadge: 'text-cursing', hover: 'hover:bg-gray-800' },
    regular:   { border: 'border-regular', bgBadge: 'bg-regular/20', textBadge: 'text-regular', hover: 'hover:bg-gray-800' },
    aprobada:  { border: 'border-approved', bgBadge: 'bg-approved/20', textBadge: 'text-approved', hover: 'hover:bg-gray-800' },
    bloqueada: { border: 'border-gray-700', bgBadge: 'bg-gray-800', textBadge: 'text-gray-400', hover: '' }
};

function renderizarApp() {
    contenedorPrincipal.innerHTML = '';
    
    // 1. Actualizar Lógica de Bloqueos
    misMaterias.forEach(m => m.actualizarEstado(misMaterias));

    // 2. Agrupar materias por AÑO
    const materiasPorAnio = misMaterias.reduce((acc, materia) => {
        if (!acc[materia.anio]) acc[materia.anio] = [];
        acc[materia.anio].push(materia);
        return acc;
    }, {});

    // 3. Dibujar cada Año
    Object.keys(materiasPorAnio).forEach(anio => {
        const seccion = document.createElement('section');
        seccion.innerHTML = `<h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-2"><span class="text-gray-500 text-lg">#</span> Año ${anio}</h2>`;
        
        const grid = document.createElement('div');
        grid.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

        materiasPorAnio[anio].forEach(materia => {
            grid.appendChild(crearTarjetaMateria(materia));
        });

        seccion.appendChild(grid);
        contenedorPrincipal.appendChild(seccion);
    });

    // 4. --- NUEVO: INSERTAR PANEL DE ESTADÍSTICAS ---
    contenedorPrincipal.appendChild(crearPanelEstadisticas());
}

// --- FUNCIÓN DEL PANEL DE PROMEDIO ---
function crearPanelEstadisticas() {
    // Calcular datos
    const materiasAprobadas = misMaterias.filter(m => m.estado === 'aprobada' && m.nota > 0);
    const sumaNotas = materiasAprobadas.reduce((sum, m) => sum + parseInt(m.nota), 0);
    const promedio = materiasAprobadas.length > 0 ? (sumaNotas / materiasAprobadas.length).toFixed(2) : '0.00';
    
    const porcentajeCarrera = ((materiasAprobadas.length / misMaterias.length) * 100).toFixed(1);

    const panel = document.createElement('section');
    panel.className = "mt-12 bg-gray-900 rounded-xl p-8 border border-gray-800 shadow-2xl";
    
    panel.innerHTML = `
        <h2 class="text-2xl font-bold text-white mb-6">📊 Estado Académico</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-purple-500">
                <p class="text-gray-400 text-sm uppercase tracking-wider">Promedio General</p>
                <p class="text-4xl font-bold text-white mt-2">${promedio}</p>
                <p class="text-xs text-gray-500 mt-1">Sin aplazos</p>
            </div>

            <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-blue-500">
                <p class="text-gray-400 text-sm uppercase tracking-wider">Avance de Carrera</p>
                <div class="flex items-end gap-2 mt-2">
                    <p class="text-4xl font-bold text-white">${porcentajeCarrera}%</p>
                    <p class="text-sm text-gray-400 mb-1">completado</p>
                </div>
                <div class="w-full bg-gray-700 h-2 rounded-full mt-3 overflow-hidden">
                    <div class="bg-blue-500 h-full" style="width: ${porcentajeCarrera}%"></div>
                </div>
            </div>

            <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-green-500">
                <p class="text-gray-400 text-sm uppercase tracking-wider">Materias Aprobadas</p>
                <p class="text-4xl font-bold text-white mt-2">${materiasAprobadas.length} <span class="text-xl text-gray-500 font-normal">/ ${misMaterias.length}</span></p>
            </div>
        </div>
    `;

    return panel;
}

// --- RENDERS DE TARJETA (Igual que antes) ---
function crearTarjetaMateria(materia) {
    const card = document.createElement('div');
    const esBloqueada = materia.estado === 'pendiente' && !materia.habilitadaParaCursar;
    const estadoKey = esBloqueada ? 'bloqueada' : materia.estado;
    const estilo = ESTILOS[estadoKey];

    card.className = `bg-gray-900 border-l-4 rounded-lg p-6 transition-all duration-200 ${estilo.border} ${estilo.hover} relative overflow-hidden`;
    if (esBloqueada) card.classList.add('opacity-60', 'grayscale-[0.5]');

    let textoBadge = materia.estado.toUpperCase();
    if (esBloqueada) textoBadge = "🔒 BLOQUEADA";

    card.innerHTML = `
        <div class="flex items-start justify-between mb-4 z-10 relative">
            <div class="pr-2">
                <h3 class="text-lg font-bold text-white leading-tight">${materia.nombre}</h3>
                <p class="text-xs text-gray-500 mt-1 uppercase tracking-wide">Cuatrimestral</p>
            </div>
            <span class="shrink-0 inline-block px-2 py-1 ${estilo.bgBadge} ${estilo.textBadge} text-[10px] font-bold tracking-wider rounded">
                ${textoBadge}
            </span>
        </div>

        <div class="min-h-[60px] z-10 relative">
            ${generarContenidoCentral(materia, esBloqueada)}
        </div>

        <div class="acciones flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-800 z-10 relative">
        </div>
    `;

    const divAcciones = card.querySelector('.acciones');
    
    if (!esBloqueada) {
        if (materia.estado === 'pendiente') {
            btn(divAcciones, 'Cursar', 'bg-pending hover:bg-pending/90', () => actualizar(materia.cursar.bind(materia)));
        } 
        else if (materia.estado === 'cursando') {
            btn(divAcciones, 'Regularizar', 'bg-cursing hover:bg-cursing/90', () => actualizar(materia.regularizar.bind(materia)));
            btn(divAcciones, 'Abandonar', 'bg-red-600 hover:bg-red-700', () => actualizar(materia.abandonar.bind(materia)));
        } 
        else if (materia.estado === 'regular') {
            if (materia.habilitadaParaFinal) {
                btn(divAcciones, 'Aprobar Final', 'bg-approved hover:bg-approved/90', () => {
                    let nota = prompt(`Nota final de ${materia.nombre}:`);
                    if (nota && nota >= 4) actualizar(() => materia.aprobar(nota));
                });
            } else {
                const info = document.createElement('span');
                info.className = "w-full text-xs text-center text-orange-400 italic bg-orange-400/10 py-1 rounded border border-orange-400/20";
                info.innerText = "⚠️ Faltan correlativas de final";
                divAcciones.appendChild(info);
            }
            btn(divAcciones, '✖', 'bg-gray-800 hover:bg-red-900/50 text-gray-400 px-3', () => actualizar(materia.rendirMal.bind(materia)));
        }
    } else {
        const requisitos = materia.reqs.paraCursar.regulares.length > 0 
            ? `Regular: ${materia.reqs.paraCursar.regulares.join(', ')}` 
            : `Aprobada: ${materia.reqs.paraCursar.aprobadas.join(', ')}`;
        divAcciones.innerHTML = `<p class="text-xs text-gray-600 w-full text-center bg-gray-950/50 py-2 rounded">🔒 Requiere: ${requisitos}</p>`;
    }

    return card;
}

function generarContenidoCentral(materia, esBloqueada) {
    if (esBloqueada) return '';

    if (materia.estado === 'aprobada') {
        return `
            <div class="flex items-center gap-3 bg-approved/10 rounded-lg p-3 border border-approved/20">
                <div class="text-2xl">🎓</div>
                <div>
                    <p class="text-sm font-bold text-approved">Nota Final: ${materia.nota}</p>
                    <p class="text-[10px] text-gray-400 uppercase tracking-widest">Aprobada</p>
                </div>
            </div>`;
    }
    
    if (materia.estado === 'regular') {
        const colorIntentos = materia.intentosDisponibles <= 1 ? 'text-red-500 border-red-500' : 'text-white border-gray-600';
        return `
            <div class="flex items-center justify-between text-sm text-gray-400 mt-2">
                <span>Intentos restantes:</span>
                <span class="px-2 py-0.5 bg-gray-800 ${colorIntentos} font-mono font-bold rounded border text-xs">
                    ${materia.intentosDisponibles}
                </span>
            </div>`;
    }

    return `<p class="text-gray-600 text-sm italic mt-2">Disponible para inscripción</p>`;
}

function btn(parent, texto, clasesColor, accion) {
    const b = document.createElement('button');
    b.innerText = texto;
    b.className = `flex-1 text-white font-medium py-2 px-3 rounded text-xs transition shadow-lg whitespace-nowrap ${clasesColor}`;
    b.onclick = accion;
    parent.appendChild(b);
}

function actualizar(accion) {
    accion();
    StorageService.guardar(misMaterias);
    renderizarApp();
}

// Arrancar
renderizarApp();