// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app-root');
    const styles = document.getElementById('view-styles');
    const whatsappButton = document.getElementById('whatsapp-fab');
    const loader = document.getElementById('loader');

    async function router() {
        app.style.display = 'none';
        loader.style.display = 'flex';
        const route = window.location.hash.substring(2) || 'login';
        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';

        whatsappButton.style.display = (route === 'login') ? 'none' : 'flex';

        if (!isLoggedIn && route !== 'login') {
            window.location.hash = '#/login'; router(); return;
        }
        if (isLoggedIn && route === 'login') {
            window.location.hash = '#/home'; router(); return;
        }

        let viewPath, stylePath;
        switch (route) {
            case 'home':
                viewPath = 'views/home.html'; stylePath = 'assets/css/main.css'; break;
            case 'wallet':
                viewPath = 'views/wallet.html'; stylePath = 'assets/css/wallet.css'; break;
            case 'my-trip':
                viewPath = 'views/my-trip.html'; stylePath = 'assets/css/my-trip.css'; break;
            case 'chat':
                viewPath = 'views/chat.html'; stylePath = 'assets/css/chat.css'; break;
            case 'profile':
                viewPath = 'views/profile.html'; stylePath = 'assets/css/profile.css'; break;
            case 'transporte':
                viewPath = 'views/transporte.html'; stylePath = 'assets/css/transporte.css'; break;
            case 'alojamiento':
                viewPath = 'views/alojamiento.html'; stylePath = 'assets/css/alojamiento.css'; break;
            case 'recomendaciones':
                viewPath = 'views/recomendaciones.html'; stylePath = 'assets/css/recomendaciones.css'; break;
            // --- NUEVO CASO AÑADIDO ---
            case 'asistencia-medica':
                viewPath = 'views/asistencia-medica.html'; stylePath = 'assets/css/asistencia-medica.css'; break;
            case 'login':
            default:
                viewPath = 'views/login.html'; stylePath = 'assets/css/login.css'; break;
        }

        try {
            const response = await fetch(viewPath);
            if (!response.ok) throw new Error('View not found');
            app.innerHTML = await response.text();
            styles.href = stylePath;
            
            updateActiveNav(route);
            
            if (route === 'home') initializeHomeView();
            else if (route === 'wallet') initializeWalletView();
            else if (route === 'login') handleLogin();
            else if (route === 'my-trip') initializeMyTripView();
            else if (route === 'chat') initializeChatView();
            else if (route === 'profile') initializeProfileView();
            else if (route === 'transporte') initializeTransporteView();
            else if (route === 'alojamiento') initializeAlojamientoView();
            else if (route === 'recomendaciones') initializeRecomendacionesView();
            // --- NUEVA LLAMADA A FUNCIÓN ---
            else if (route === 'asistencia-medica') initializeAsistenciaMedicaView();

        } catch (error) {
            console.error('Error loading view:', error);
            app.innerHTML = `<h1>Error: No se pudo cargar la vista.</h1>`;
        } finally {
            loader.style.display = 'none';
            app.style.display = 'block';
        }
    }
    window.addEventListener('hashchange', router);
    router();
});

function updateActiveNav(currentRoute) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const itemRoute = item.getAttribute('href').substring(2);
        if (itemRoute === currentRoute) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function initializeHomeView() {
    const recommendationCard = document.querySelector('.recommendation-card');
    const submenu = document.getElementById('recommendations-submenu');
    if (recommendationCard && submenu) {
        recommendationCard.addEventListener('click', () => {
            submenu.classList.toggle('active');
            recommendationCard.classList.toggle('active');
        });
    }
}

function initializeWalletView() {
    const mainView = document.getElementById('wallet-main-view');
    const detailView = document.getElementById('wallet-detail-view');
    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');
    const backButton = document.getElementById('back-to-wallet');
    const categoryCards = document.querySelectorAll('.category-card');
    let documents = [
        { id: 1, name: "Pasaporte - Copia", type: "PDF", size: "2.4 MB" },
        { id: 2, name: "Visa USA", type: "PDF", size: "1.1 MB" },
    ];
    const contentData = {
        flights: { title: 'Pases de Abordar', html: `<div class="detail-card"><div class="flight-card-header"><div><p class="flight-number">AV123</p><p class="airline">Avianca</p></div><div class="qr-placeholder">✈️</div></div><div class="flight-path"><div class="airport"><p>BOG</p><p class="airport-label">Origen</p></div><div class="path-line"><span class="path-icon">✈️</span></div><div class="airport"><p>MIA</p><p class="airport-label">Destino</p></div></div><div class="flight-details-grid"><div class="detail-item"><p class="label">🗓️ Fecha</p><p class="value">2025-11-15</p></div><div class="detail-item"><p class="label">🕒 Embarque</p><p class="value">14:30</p></div><div class="detail-item"><p class="label">Asiento</p><p class="value">12A - Puerta B7</p></div></div></div>` },
        hotels: { title: 'Reservas de Hotel', html: `<div class="detail-card"><div class="hotel-card-header"><div class="flex-1"><h3 class="hotel-name">Hotel Plaza Royal</h3><p class="hotel-address"><span>📍</span> Calle 100 #15-20, Bogotá</p></div><button class="map-button">🗺️</button></div><div class="hotel-dates"><div class="date-box"><p class="label">Check-in</p><p class="value">2025-11-15</p></div><div class="date-box"><p class="label">Check-out</p><p class="value">2025-11-18</p></div></div><div class="hotel-confirmation"><p class="label">Código de Confirmación</p><p class="value">HTL-892341</p></div></div>` },
        tickets: { title: 'Tickets y Entradas', html: `<div class="detail-card"><h3>Próximamente...</h3><p>Aquí verás tus tickets para tours y eventos.</p></div>` },
        documents: { title: 'Documentos', html: `<button id="upload-doc-btn" class="upload-button"><span>📤</span> Subir Documento</button><div id="document-list-container"></div>` }
    };
    function renderDocuments() {
        const container = document.getElementById('document-list-container');
        if (!container) return;
        container.innerHTML = documents.length === 0 ? `<div class="text-center py-12 bg-white rounded-xl"><p class="text-gray-500">No hay documentos guardados</p></div>` : documents.map(doc => `<div class="document-card" data-doc-id="${doc.id}"><div class="document-icon-container">📄</div><div class="document-details"><h3 class="document-name">${doc.name}</h3><div class="document-meta"><span>${doc.type}</span> • <span>${doc.size}</span></div></div><div class="document-actions"><button class="delete-doc-btn" data-doc-id="${doc.id}">🗑️</button></div></div>`).join('');
        document.querySelectorAll('.delete-doc-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const docId = parseInt(e.currentTarget.dataset.docId);
                documents = documents.filter(d => d.id !== docId);
                renderDocuments();
            });
        });
    }
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            const data = contentData[category];
            if (data) {
                detailTitle.innerText = data.title;
                detailContent.innerHTML = data.html;
                if (category === 'documents') {
                    renderDocuments();
                    document.getElementById('upload-doc-btn').addEventListener('click', () => {
                        const newDoc = { id: Date.now(), name: "Nuevo Archivo.pdf", type: "PDF", size: "1.2 MB" };
                        documents.push(newDoc);
                        renderDocuments();
                    });
                }
                mainView.style.display = 'none';
                detailView.style.display = 'block';
            }
        });
    });
    backButton.addEventListener('click', () => {
        mainView.style.display = 'block';
        detailView.style.display = 'none';
    });
}

// --- RESTO DE FUNCIONES DE INICIALIZACIÓN ---
function initializeMyTripView() { window.goBack = () => window.location.hash = '#/home'; }
function initializeChatView() { window.goBack = () => window.location.hash = '#/home'; /* ... más lógica si es necesaria ... */ }
function initializeProfileView() {
    window.goBack = () => window.location.hash = '#/home';
    window.logout = () => {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
            sessionStorage.removeItem('isLoggedIn');
            window.location.hash = '#/login';
        }
    };
}
function initializeTransporteView() { window.goBack = () => window.location.hash = '#/home'; }
function initializeAlojamientoView() { window.goBack = () => window.location.hash = '#/home'; }
function initializeRecomendacionesView() { 
    window.goBack = () => window.location.hash = '#/home'; 
    // Aquí puedes añadir la lógica de los modales si es necesario
}

// --- FUNCIÓN AÑADIDA PARA ASISTENCIA MÉDICA ---
function initializeAsistenciaMedicaView() {
    window.goBack = () => window.location.hash = '#/home';
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const numberToCopy = button.dataset.number;
            navigator.clipboard.writeText(numberToCopy).then(() => {
                const originalIcon = button.innerHTML;
                button.innerHTML = '✔️';
                button.style.color = '#22c55e';
                setTimeout(() => {
                    button.innerHTML = originalIcon;
                    button.style.color = '';
                }, 2000);
            }).catch(err => console.error('Error al copiar:', err));
        });
    });
}