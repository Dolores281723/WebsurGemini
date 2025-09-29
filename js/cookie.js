window.addEventListener('DOMContentLoaded', () => {
    const COOKIE_CONSENT_NAME = 'websur_cookie_consent';
    const COOKIE_EXPIRATION_DAYS = 180; // 6 meses

    const modalElement = document.getElementById('cookieConsentModal');
    if (!modalElement) return;

    const cookieModal = new bootstrap.Modal(modalElement);

    const acceptAllBtn = document.getElementById('acceptAllCookies');
    const rejectAllBtn = document.getElementById('rejectAllCookies');
    const acceptSelectionBtn = document.getElementById('acceptSelectionCookies');

    const analyticsCheckbox = document.getElementById('analyticsCookies');
    const marketingCheckbox = document.getElementById('marketingCookies');

    // Función para obtener el valor de una cookie
    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
        return null;
    };

    // Función para establecer una cookie
    const setCookie = (name, value, days) => {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (JSON.stringify(value) || "") + expires + "; path=/";
    };

    // Función para guardar las preferencias
    const savePreferences = (preferences) => {
        setCookie(COOKIE_CONSENT_NAME, preferences, COOKIE_EXPIRATION_DAYS);
        cookieModal.hide();
        // Aquí podrías disparar eventos o cargar scripts basados en el consentimiento
        // Por ejemplo: if (preferences.analytics) { loadGoogleAnalytics(); }
    };

    // Event Listeners para los botones
    acceptAllBtn.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: true,
            marketing: true,
            timestamp: new Date().toISOString()
        };
        savePreferences(preferences);
    });

    rejectAllBtn.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: false,
            marketing: false,
            timestamp: new Date().toISOString()
        };
        savePreferences(preferences);
    });

    acceptSelectionBtn.addEventListener('click', () => {
        const preferences = {
            necessary: true,
            analytics: analyticsCheckbox.checked,
            marketing: marketingCheckbox.checked,
            timestamp: new Date().toISOString()
        };
        savePreferences(preferences);
    });

    // Comprobar si el consentimiento ya fue dado
    const existingConsent = getCookie(COOKIE_CONSENT_NAME);
    if (!existingConsent) {
        cookieModal.show();
    }
});

// Función global para que otros scripts puedan verificar el consentimiento
function getCookieConsent() {
    try {
        const cookieValue = document.cookie
            .split('; ')
            .find(row => row.startsWith('websur_cookie_consent='))
            ?.split('=')[1];
        return cookieValue ? JSON.parse(cookieValue) : null;
    } catch (e) {
        return null;
    }
}
