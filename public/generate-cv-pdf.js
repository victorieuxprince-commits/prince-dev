// Script pour générer le CV en PDF
// Ce script utilise html2pdf.js pour convertir le CV HTML en PDF

function generateCVPDF() {
    // Charger html2pdf.js depuis CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    script.onload = function() {
        // Configuration pour html2pdf
        const element = document.getElementById('cv-content');
        const opt = {
            margin: 0.5,
            filename: 'CV_Prince_BONGO.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        // Générer le PDF
        html2pdf().set(opt).from(element).save();
    };
    document.head.appendChild(script);
}

// Fonction pour télécharger le CV
function downloadCV() {
    // Ouvrir le CV dans une nouvelle fenêtre pour impression
    const printWindow = window.open('/cv.html', '_blank');
    printWindow.onload = function() {
        printWindow.print();
    };
}

// Fonction pour afficher le CV dans le modal
function showCVModal() {
    // Cette fonction sera gérée par Vue.js
    console.log('Afficher le modal CV');
}

