// Ponto 4: Interatividade - Menu Hamburguer e Funcionalidade "Ler Mais"
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Lógica do Menu Hamburguer ---
    // Seleção de elementos
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        // Adiciona o evento de clique ao botão
        menuToggle.addEventListener('click', () => {
            // Alterna a classe 'active' na tag <nav> para mostrar/esconder
            mainNav.classList.toggle('active');
            
            // Acessibilidade (aria-expanded)
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });

        // Fechar menu ao clicar no link (melhora a usabilidade mobile)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // --- 2. Lógica do Botão "Ler Mais" ---
    const lerMaisButtons = document.querySelectorAll('.btn-ler-mais');

    lerMaisButtons.forEach(button => {
        button.addEventListener('click', () => {
            const article = button.closest('.artigo-card');
            const resumo = article.querySelector('.resumo');
            const completo = article.querySelector('.conteudo-completo');
            
            // Alterna a visibilidade do conteúdo completo e do resumo
            completo.classList.toggle('visivel');
            resumo.classList.toggle('escondido');
            
            // Atualiza o texto do botão
            if (completo.classList.contains('visivel')) {
                button.textContent = '« Recolher Texto';
            } else {
                button.textContent = 'Ler Artigo Completo »';
            }
        });
    });
});