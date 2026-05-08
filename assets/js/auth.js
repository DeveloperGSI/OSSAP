// assets/js/auth.js

function handleLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return; // Salir si el formulario no existe en la vista actual

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        if (email === 'demo@ossa.com' && password === '123456') {
            alert('¡Login exitoso! Redirigiendo al Dashboard...');
            sessionStorage.setItem('isLoggedIn', 'true');
            // Disparamos el cambio de ruta
            window.location.hash = '#/home';
        } else {
            errorMessage.style.display = 'block';
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 3000);
        }
    });
}

function showForgotPassword() {
    alert('Función de recuperación de contraseña\n\nIngresa tu email y te enviaremos un enlace para restablecer tu contraseña.');
}