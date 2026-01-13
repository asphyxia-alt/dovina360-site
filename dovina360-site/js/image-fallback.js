// Create placeholder images as fallbacks
document.addEventListener('DOMContentLoaded', () => {
    // Create SVG placeholder for missing images
    const createPlaceholder = (width, height, text) => {
        return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%231a1a1a'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%2300ff88'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;
    };

    // Handle image errors
    document.querySelectorAll('img').forEach(img => {
        if (!img.complete || img.naturalHeight === 0) {
            img.addEventListener('error', function () {
                if (this.alt && !this.src.startsWith('data:')) {
                    const width = this.width || 800;
                    const height = this.height || 600;
                    this.src = createPlaceholder(width, height, this.alt);
                }
            });
        }
    });
});
