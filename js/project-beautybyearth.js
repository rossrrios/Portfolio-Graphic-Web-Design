// ==================== BEAUTY BY EARTH — Gallery ====================
(function () {
    'use strict';

    const mainImage = document.getElementById('galleryMainImage');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    if (!mainImage || thumbs.length === 0) return;

    const images = Array.from(thumbs).map(t => t.querySelector('img').src);
    const alts = Array.from(thumbs).map(t => {
        const img = t.querySelector('img');
        return img.alt || '';
    });

    function selectThumb(index) {
        thumbs.forEach((t, i) => {
            t.classList.toggle('active', i === index);
            t.setAttribute('aria-selected', i === index);
        });
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = images[index];
            mainImage.alt = alts[index] || `Product image ${index + 1}`;
            mainImage.style.opacity = '1';
        }, 150);
    }

    thumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => selectThumb(index));
    });

    // Keyboard navigation
    const thumbContainer = document.querySelector('.gallery-thumbnails');
    if (thumbContainer) {
        thumbContainer.addEventListener('keydown', (e) => {
            const current = document.activeElement;
            const currentIndex = Array.from(thumbs).indexOf(current);
            if (currentIndex === -1) return;

            let nextIndex = currentIndex;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                nextIndex = (currentIndex + 1) % thumbs.length;
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                nextIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
            } else if (e.key === 'Home') {
                e.preventDefault();
                nextIndex = 0;
            } else if (e.key === 'End') {
                e.preventDefault();
                nextIndex = thumbs.length - 1;
            }

            if (nextIndex !== currentIndex) {
                thumbs[nextIndex].focus();
                selectThumb(nextIndex);
            }
        });
    }
})();