document.addEventListener('DOMContentLoaded', () => {
    const zoomImage = document.getElementById('zoom-image');
    if (!zoomImage) return; 
    
    const zoomContainer = zoomImage.parentElement;
    
    let isZoomActive = false; 
    let currentZoom = 1;      
    const zoomStep = 0.2;     
    const maxZoom = 4;        
    const minZoom = 1;        

    let lastXPercent = 50; 
    let lastYPercent = 50;

    // 1. Escucha el Clic (Activar/Desactivar el modo Zoom)
    zoomContainer.addEventListener('click', (e) => {
        e.preventDefault();

        isZoomActive = !isZoomActive; 

        if (!isZoomActive) {
            currentZoom = 1;
            zoomImage.style.transform = 'scale(1)';
            zoomImage.style.cursor = 'zoom-in';
            zoomImage.style.transformOrigin = 'center center';
            
        } else {
            const containerRect = zoomContainer.getBoundingClientRect();
            const x = e.clientX - containerRect.left;
            const y = e.clientY - containerRect.top;
            
            lastXPercent = (x / containerRect.width) * 100;
            lastYPercent = (y / containerRect.height) * 100;

            currentZoom = 1.2; 
            
            zoomImage.style.transformOrigin = `${lastXPercent}% ${lastYPercent}%`;
            zoomImage.style.transform = `scale(${currentZoom})`;
            zoomImage.style.cursor = 'zoom-out';
        }
    });

    // 2. Escucha el movimiento del ratón (para actualizar el enfoque)
    zoomContainer.addEventListener('mousemove', (e) => {
        if (isZoomActive) {
            const containerRect = zoomContainer.getBoundingClientRect();
            const x = e.clientX - containerRect.left;
            const y = e.clientY - containerRect.top;
            
            lastXPercent = (x / containerRect.width) * 100;
            lastYPercent = (y / containerRect.height) * 100;
            
            zoomImage.style.transformOrigin = `${lastXPercent}% ${lastYPercent}%`;
        }
    });

    // 3. Escucha la Rueda (Scroll) (Aumentar/Disminuir el zoom)
    zoomContainer.addEventListener('wheel', (e) => {
        if (!isZoomActive) return; 

        e.preventDefault(); 
        
        if (e.deltaY < 0) {
            currentZoom = Math.min(maxZoom, currentZoom + zoomStep);
        } else {
            currentZoom = Math.max(minZoom, currentZoom - zoomStep);
        }
        
        if (currentZoom > 1) {
            zoomImage.style.transform = `scale(${currentZoom})`;
            zoomImage.style.cursor = 'zoom-out';
        } else {
            currentZoom = 1;
            zoomImage.style.transform = 'scale(1)';
            zoomImage.style.cursor = 'zoom-in';
            isZoomActive = false;
        }
    }, { passive: false }); 
});