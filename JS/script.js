// Menu Mobile Toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
}

// Form Submit (Apenas na página de contato)
function handleGymSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const goal = document.getElementById('goal').value;
    alert(`Bem-vindo ao time, ${name}!\nSeu objetivo: ${goal}.\nEntraremos em contato pelo WhatsApp para agendar sua aula.`);
    document.getElementById('gymForm').reset();
}
