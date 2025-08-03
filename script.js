// Variables globales
let currentText = '';
let currentPage = 0;
let pages = [];
let isTyping = false;
let typingSpeed = 50; // milisegundos por carácter
let charactersPerPage = 500;

// Elementos del DOM
const uploadSection = document.getElementById('uploadSection');
const readerSection = document.getElementById('readerSection');
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const fileName = document.getElementById('fileName');
const textDisplay = document.getElementById('textDisplay');
const pageInfo = document.getElementById('pageInfo');
const progressBar = document.getElementById('progressBar');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProgress();
});

// Inicializar la aplicación
function initializeApp() {
    console.log('🚀 Retro Book Reader iniciado');
    
    // Verificar si hay un archivo guardado
    const savedFile = localStorage.getItem('retroBookReader_file');
    if (savedFile) {
        loadSavedFile(savedFile);
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Drag and drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // File input
    fileInput.addEventListener('change', handleFileSelect);
    
    // Controles
    prevBtn.addEventListener('click', goToPreviousPage);
    nextBtn.addEventListener('click', goToNextPage);
    restartBtn.addEventListener('click', restartReading);
    
    // Teclas de acceso rápido
    document.addEventListener('keydown', handleKeyboard);
}

// Manejar drag and drop
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'text/plain') {
        loadFile(files[0]);
    } else {
        showError('Por favor, selecciona un archivo .txt válido');
    }
}

// Manejar selección de archivo
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        loadFile(file);
    }
}

// Cargar archivo
function loadFile(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        currentText = e.target.result;
        fileName.textContent = file.name;
        
        // Dividir en páginas
        pages = splitIntoPages(currentText);
        
        // Guardar información del archivo
        saveFileInfo(file.name, currentText);
        
        // Mostrar primera página
        showReader();
        currentPage = 0;
        displayPage(currentPage);
        
        console.log(`📖 Archivo cargado: ${file.name} (${currentText.length} caracteres)`);
    };
    
    reader.onerror = function() {
        showError('Error al leer el archivo');
    };
    
    reader.readAsText(file);
}

// Cargar archivo guardado
function loadSavedFile(savedFileData) {
    try {
        const data = JSON.parse(savedFileData);
        currentText = data.content;
        fileName.textContent = data.name;
        pages = splitIntoPages(currentText);
        
        showReader();
        currentPage = parseInt(localStorage.getItem('retroBookReader_page')) || 0;
        displayPage(currentPage);
        
        console.log(`📖 Archivo guardado cargado: ${data.name}`);
    } catch (error) {
        console.error('Error al cargar archivo guardado:', error);
        localStorage.removeItem('retroBookReader_file');
        localStorage.removeItem('retroBookReader_page');
    }
}

// Dividir texto en páginas
function splitIntoPages(text) {
    const pages = [];
    let start = 0;
    
    while (start < text.length) {
        let end = start + charactersPerPage;
        
        // Buscar un buen punto de corte (final de palabra o párrafo)
        if (end < text.length) {
            // Buscar el último espacio o salto de línea en el rango
            let lastSpace = text.lastIndexOf(' ', end);
            let lastNewline = text.lastIndexOf('\n', end);
            let bestBreak = Math.max(lastSpace, lastNewline);
            
            if (bestBreak > start + charactersPerPage * 0.7) {
                end = bestBreak + 1;
            }
        }
        
        pages.push(text.substring(start, end).trim());
        start = end;
    }
    
    return pages;
}

// Mostrar sección de lectura
function showReader() {
    uploadSection.style.display = 'none';
    readerSection.style.display = 'block';
    readerSection.classList.add('fade-in');
}

// Mostrar página con efecto de máquina de escribir
function displayPage(pageIndex) {
    if (pageIndex < 0 || pageIndex >= pages.length) return;
    
    currentPage = pageIndex;
    const pageText = pages[pageIndex];
    
    // Actualizar información de progreso
    updateProgressInfo();
    
    // Limpiar área de texto
    textDisplay.innerHTML = '<div class="cursor">|</div>';
    
    // Efecto de máquina de escribir
    typeText(pageText);
    
    // Actualizar botones
    updateNavigationButtons();
    
    // Guardar progreso
    saveProgress();
}

// Efecto de máquina de escribir
function typeText(text) {
    if (isTyping) return;
    
    isTyping = true;
    let index = 0;
    const cursor = textDisplay.querySelector('.cursor');
    
    function typeNextChar() {
        if (index < text.length) {
            const char = text[index];
            const charSpan = document.createElement('span');
            charSpan.textContent = char;
            charSpan.style.opacity = '0';
            charSpan.style.animation = 'fadeIn 0.1s ease-in forwards';
            
            textDisplay.insertBefore(charSpan, cursor);
            index++;
            
            // Velocidad variable según el carácter
            let delay = typingSpeed;
            if (char === ' ' || char === '\n') {
                delay = typingSpeed * 0.5;
            } else if (char === '.' || char === '!' || char === '?') {
                delay = typingSpeed * 2;
            }
            
            setTimeout(typeNextChar, delay);
        } else {
            isTyping = false;
        }
    }
    
    typeNextChar();
}

// Actualizar información de progreso
function updateProgressInfo() {
    const totalPages = pages.length;
    const currentPageNum = currentPage + 1;
    const progress = Math.round((currentPageNum / totalPages) * 100);
    
    pageInfo.textContent = `Página ${currentPageNum} de ${totalPages}`;
    
    // Barra de progreso visual
    const filledBlocks = Math.round(progress / 5);
    const emptyBlocks = 20 - filledBlocks;
    const progressVisual = '█'.repeat(filledBlocks) + '░'.repeat(emptyBlocks);
    progressBar.textContent = `${progressVisual} ${progress}%`;
}

// Actualizar botones de navegación
function updateNavigationButtons() {
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === pages.length - 1;
}

// Navegación
function goToPreviousPage() {
    if (currentPage > 0 && !isTyping) {
        displayPage(currentPage - 1);
    }
}

function goToNextPage() {
    if (currentPage < pages.length - 1 && !isTyping) {
        displayPage(currentPage + 1);
    }
}

function restartReading() {
    if (!isTyping) {
        currentPage = 0;
        displayPage(currentPage);
    }
}

// Manejar teclas de acceso rápido
function handleKeyboard(e) {
    if (isTyping) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            e.preventDefault();
            goToPreviousPage();
            break;
        case 'ArrowRight':
        case ' ':
            e.preventDefault();
            goToNextPage();
            break;
        case 'Home':
            e.preventDefault();
            restartReading();
            break;
    }
}

// Guardar progreso en localStorage
function saveProgress() {
    localStorage.setItem('retroBookReader_page', currentPage.toString());
}

// Guardar información del archivo
function saveFileInfo(name, content) {
    const fileData = {
        name: name,
        content: content,
        timestamp: Date.now()
    };
    localStorage.setItem('retroBookReader_file', JSON.stringify(fileData));
}

// Cargar progreso desde localStorage
function loadProgress() {
    const savedPage = localStorage.getItem('retroBookReader_page');
    if (savedPage !== null) {
        currentPage = parseInt(savedPage);
    }
}

// Mostrar error
function showError(message) {
    // Crear notificación de error
    const notification = document.createElement('div');
    notification.className = 'error-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4444;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        font-family: inherit;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Agregar estilos para animaciones de notificación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Función para cambiar velocidad de escritura
function setTypingSpeed(speed) {
    typingSpeed = speed;
    console.log(`⚡ Velocidad de escritura cambiada a ${speed}ms por carácter`);
}

// Función para cambiar caracteres por página
function setCharactersPerPage(chars) {
    charactersPerPage = chars;
    if (currentText) {
        pages = splitIntoPages(currentText);
        displayPage(currentPage);
    }
    console.log(`📄 Caracteres por página cambiados a ${chars}`);
}

// Exportar funciones para uso en consola
window.RetroBookReader = {
    setTypingSpeed,
    setCharactersPerPage,
    restartReading,
    goToNextPage,
    goToPreviousPage
};

console.log('🎮 Controles disponibles:');
console.log('• Flechas izquierda/derecha o Espacio: Navegar páginas');
console.log('• Home: Reiniciar lectura');
console.log('• RetroBookReader.setTypingSpeed(ms): Cambiar velocidad');
console.log('• RetroBookReader.setCharactersPerPage(num): Cambiar caracteres por página'); 