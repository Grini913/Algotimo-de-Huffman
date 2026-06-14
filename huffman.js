class HuffmanNode {
    constructor(char, freq) {
        this.char = char;        // Carácter
        this.freq = freq;        // Frecuencia
        this.left = null;        // Hijo izquierdo
        this.right = null;       // Hijo derecho
    }
}

// Comparador: Subárbol antes que nodo hoja en empate
function compareNodes(a, b) {
    if (a.freq !== b.freq) return a.freq - b.freq;
    if (!a.char && b.char) return -1;   // subárbol primero
    if (a.char && !b.char) return 1;
    return 0;
}

function calculateFrequencies(text) {
    const freq = {};
    for (let char of text) {
        freq[char] = (freq[char] || 0) + 1;
    }
    return freq;
}

function buildHuffmanTree(freqMap) {
    let nodes = [];
    // Crear nodos hoja
    for (let [char, freq] of Object.entries(freqMap)) {
        if (freq > 0) nodes.push(new HuffmanNode(char, freq));
    }

    if (nodes.length === 0) return null;
    if (nodes.length === 1) return nodes[0];

    while (nodes.length > 1) {
        nodes.sort(compareNodes); // Ordenar
        const left = nodes.shift(); // Sacar el de menor frecuencia
        const right = nodes.shift(); // Sacar el siguiente

        const parent = new HuffmanNode(null, left.freq + right.freq);
        parent.left = left;
        parent.right = right;
        nodes.push(parent);// Insertar nodo padre
    }
    return nodes[0]; // Raíz del árbol
}

function assignCodes(node, code = '', codes = {}) {
    if (!node) return codes;
    if (node.char !== null) {
        codes[node.char] = code || '0'; // Asignar código al carácter
    }
    assignCodes(node.left, code + '0', codes); // Izquierda = 0
    assignCodes(node.right, code + '1', codes); // Derecha  = 1
    return codes;
}

function compressWithHuffman(text) {
    const freqMap = calculateFrequencies(text);
    const tree = buildHuffmanTree(freqMap);
    if (!tree) return null;

    const codes = assignCodes(tree);
    let compressed = '';
    for (let char of text) {
        compressed += codes[char];
    }

    return { tree, codes, compressed, freqMap };
}

function decompressWithHuffman(compressed, tree) {
    let result = '';
    let current = tree;
    for (let bit of compressed) {
        current = bit === '0' ? current.left : current.right;
        if (current && current.char !== null) {
            result += current.char;
            current = tree;
        }
    }
    return result;
}

// === Funciones para la interfaz ===
function renderTable(freqMap, codes) {
    const tbody = document.querySelector('#huffmanTable tbody');
    tbody.innerHTML = '';

    let totalHuffmanBits = 0;

    // Crear array para ordenar
    const tableData = Object.entries(codes).map(([char, code]) => {
        const freq = freqMap[char] || 0;
        const bits = freq * code.length;
        totalHuffmanBits += bits;
        return { char, freq, code, length: code.length, bits };
    });

    // Ordenar por frecuencia de menor a mayor
    tableData.sort((a, b) => a.freq - b.freq);

    // Llenar la tabla
    tableData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.char === ' ' ? '␣' : item.char}</td>
            <td>${item.freq}</td>
            <td>${item.code}</td>
            <td>${item.length}</td>
            <td>${item.bits}</td>
        `;
        tbody.appendChild(row);
    });
}

function showStatistics(text, compressed, freqMap) {
    const originalBits = text.length * 8;
    let huffmanBits = 0;

    for (let [char, code] of Object.entries(huffmanCodes)) {
        const freq = freqMap[char] || 0;
        huffmanBits += freq * code.length;
    }

    const compressionRatio = (huffmanBits / originalBits * 100).toFixed(2);  
    const reductionPercent = (100 - compressionRatio).toFixed(2);            

    document.getElementById('originalPreview').textContent = text.length > 80 
        ? text.substring(0, 77) + '...' 
        : text;

    // Mostrar con operaciones visibles
    document.getElementById('originalBits').innerHTML = `
        ${text.length} caracteres × 8 bits = <strong>${originalBits}</strong>
    `;

    document.getElementById('huffmanBits').innerHTML = `
        <strong>${huffmanBits}</strong> bits
    `;
    
    // Texto de reducción
    document.getElementById('reduction').innerHTML = `
        <strong>El número de bits se ha reducido a ${compressionRatio}%</strong><br>
        <small>(${huffmanBits}/${originalBits} × 100 = ${compressionRatio}%)</small>
    `;

    const compressedEl = document.getElementById('compressedCode');
    compressedEl.textContent = compressed || '(vacío)';
}