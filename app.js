


function showAlert(message, type = 'info', timeout = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.remove();
    }, timeout);
}

const menutoggle = document.getElementById("menu-toggle") || document.getElementById("menuToggle");
const navlinks = document.getElementById("navlinks");

if (menutoggle && navlinks) {
    menutoggle.addEventListener("click", () => {
        const isOpen = navlinks.classList.toggle("show");
        menutoggle.setAttribute("aria-expanded", isOpen);
    });
}

