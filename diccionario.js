// diccionario.js - Lógica del traductor

let diccionarioGlobal = [];

// Cargar palabras desde el JSON
async function cargarDiccionario() {
    try {
        const response = await fetch('data/palabras.json');
        const data = await response.json();
        diccionarioGlobal = data.palabras;
        
        // Cargar palabras guardadas localmente
        const localData = localStorage.getItem('palabras_agregadas');
        if (localData) {
            const agregadas = JSON.parse(localData);
            diccionarioGlobal = [...diccionarioGlobal, ...agregadas];
        }
        
        return diccionarioGlobal;
    } catch (error) {
        console.error('Error cargando diccionario:', error);
        // Intentar cargar desde localStorage
        const localData = localStorage.getItem('palabras_agregadas');
        if (localData) {
            diccionarioGlobal = JSON.parse(localData);
        }
        return diccionarioGlobal || [];
    }
}

// Traducir palabra
function traducir(query) {
    const q = query.toLowerCase().trim();
    return diccionarioGlobal.find(p => 
        p.zapoteco.toLowerCase() === q || 
        p.significado.toLowerCase() === q
    );
}

// Buscar palabras (para filtrado)
function buscarPalabras(query) {
    const q = query.toLowerCase().trim();
    if (!q) return diccionarioGlobal;
    
    return diccionarioGlobal.filter(p => 
        p.zapoteco.toLowerCase().includes(q) || 
        p.significado.toLowerCase().includes(q)
    );
}

// Agregar nueva palabra
function agregarPalabra(zapoteco, significado) {
    const existe = diccionarioGlobal.some(p => 
        p.zapoteco.toLowerCase() === zapoteco.toLowerCase()
    );
    
    if (existe) {
        return { success: false, message: 'Esta palabra ya existe en el diccionario' };
    }
    
    const nuevaPalabra = { 
        zapoteco: zapoteco.trim(), 
        significado: significado.trim() 
    };
    
    diccionarioGlobal.push(nuevaPalabra);
    
    // Guardar en localStorage
    const palabrasAgregadas = diccionarioGlobal.filter(p => 
        !p.hasOwnProperty('fromBase') 
    );
    localStorage.setItem('palabras_agregadas', JSON.stringify(palabrasAgregadas));
    
    return { success: true, message: 'Palabra agregada correctamente' };
}

// Escapar HTML
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}