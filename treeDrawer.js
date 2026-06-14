function renderTree(root) {
    const canvas = document.getElementById('treeCanvas');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpia el canvas
    
    if (!root) return;

    const totalLevels = getTreeHeight(root);
    const startX = canvas.width / 2;
    const startY = 60;
    const verticalSpacing = Math.min(85, (canvas.height - 120) / totalLevels);

    drawNode(ctx, root, startX, startY, canvas.width * 0.38, verticalSpacing, 0);
}

function getTreeHeight(node) {
    if (!node) return 0;
    return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
}

function drawNode(ctx, node, x, y, dx, dy, level) {
    if (!node) return;

    const radius = 22;

    // Dibujar ramas y etiquetas 0 / 1
    if (node.left || node.right) {
        const childY = y + dy;
        const childDx = dx * 0.55;

        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 2.5;

        // Rama izquierda (0)
        if (node.left) {
            ctx.beginPath();
            ctx.moveTo(x - 8, y + radius - 2);
            ctx.lineTo(x - childDx, childY - radius + 2);
            ctx.stroke();

            // Etiqueta "0"
            const midX = (x + (x - childDx)) / 2 - 12;
            const midY = (y + childY) / 2 - 5;
            ctx.fillStyle = '#e74c3c';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('0', midX, midY);

            drawNode(ctx, node.left, x - childDx, childY, childDx, dy, level + 1);
        }

        // Rama derecha (1)
        if (node.right) {
            ctx.beginPath();
            ctx.moveTo(x + 8, y + radius - 2);
            ctx.lineTo(x + childDx, childY - radius + 2);
            ctx.stroke();

            // Etiqueta "1"
            const midX = (x + (x + childDx)) / 2 + 12;
            const midY = (y + childY) / 2 - 5;
            ctx.fillStyle = '#e74c3c';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('1', midX, midY);

            drawNode(ctx, node.right, x + childDx, childY, childDx, dy, level + 1);
        }
    }

    // Dibujar nodo
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = node.char !== null ? '#27ae60' : '#2980b9';
    ctx.fill();
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Texto del nodo
    ctx.fillStyle = 'white';
    ctx.font = 'bold 13px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const label = node.char !== null ? 
                 (node.char === ' ' ? '␣' : node.char) : 
                 node.freq;
    
    ctx.fillText(label, x, y);
}