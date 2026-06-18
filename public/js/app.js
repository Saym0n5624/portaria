/**
 * public/js/app.js
 * Scripts do frontend — sem frameworks, JavaScript puro.
 * Responsável por interações simples na interface.
 */

// -------------------------------------------------------
// Confirmação antes de excluir
// -------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {

    // Marca o link ativo na sidebar com base na URL atual
    marcarNavAtivo();

    // Fecha alertas ao clicar no X
    document.querySelectorAll('.alerta-fechar').forEach(function (btn) {
        btn.addEventListener('click', function () {
            this.closest('.alerta').remove();
        });
    });

    // Auto-ocultar alertas após 5 segundos
    setTimeout(function () {
        document.querySelectorAll('.alerta').forEach(function (el) {
            el.style.transition = 'opacity 0.5s';
            el.style.opacity = '0';
            setTimeout(function () { el.remove(); }, 500);
        });
    }, 5000);

});

/**
 * Confirma antes de executar ação destrutiva (exclusão).
 * Chamado inline: onclick="return confirmarExclusao()"
 */
function confirmarExclusao(nome) {
    var msg = nome
        ? 'Tem certeza que deseja remover "' + nome + '"? Esta ação não pode ser desfeita.'
        : 'Tem certeza que deseja remover este registro? Esta ação não pode ser desfeita.';
    return confirm(msg);
}

/**
 * Marca o item de navegação correspondente à página atual como ativo.
 */
function marcarNavAtivo() {
    var caminho = window.location.pathname;
    var links   = document.querySelectorAll('.sidebar-nav a');

    links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href) return;

        // Correspondência exata ou prefixo de rota
        if (caminho === href || (href !== '/' && caminho.startsWith(href))) {
            link.classList.add('ativo');
        }
    });
}
