document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de interatividade 1: Um alerta para o formulário de contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita o recarregamento da página

            alert('Mensagem enviada com sucesso! Obrigado pelo contato.');

            // Opcional: Limpar o formulário após o envio
            contactForm.reset();
        });
    }

    // Exemplo de interatividade 2: Animação simples ao rolar a página
    const sections = document.querySelectorAll('.content');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.5 // Aciona quando 50% do elemento está visível
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});