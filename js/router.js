/* =====================================================
   W3M2ENGENHARIAS
   ROTEADOR DA SPA
===================================================== */

import { renderizarPainel } from './painel.js';
import { renderizarEmpresas } from './empresas.js';
import { renderizarEmpreendimentos } from './empreendimentos.js';
import { renderizarServicos } from './servicos.js';
import { renderizarRelatorios } from './relatorio.js';


// =====================================================
// ROTAS DO SISTEMA
// =====================================================

const rotas = {

    '/': renderizarPainel,

    '/empresas': renderizarEmpresas,

    '/empreendimentos': renderizarEmpreendimentos,

    '/servicos': renderizarServicos,

    '/relatorio': renderizarRelatorios

};


// =====================================================
// CARREGAR ROTA
// =====================================================

export async function carregarRota() {

    const caminho = window.location.pathname;

    const renderizar = rotas[caminho] || renderizarPainel;

    await renderizar();

    window.scrollTo(0, 0);

}


// =====================================================
// NAVEGAÇÃO SPA
// =====================================================

document.addEventListener('click', evento => {

    const link = evento.target.closest('a[data-link]');

    if (!link) return;

    const destino = new URL(link.href);

    if (destino.origin !== window.location.origin) return;

    evento.preventDefault();

    if (destino.pathname === window.location.pathname) return;

    window.history.pushState({}, '', destino.pathname);

    carregarRota();

});


// =====================================================
// BOTÃO VOLTAR E AVANÇAR
// =====================================================

window.addEventListener('popstate', () => {

    carregarRota();

});
