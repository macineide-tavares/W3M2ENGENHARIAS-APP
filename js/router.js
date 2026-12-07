/* =====================================================
   W3M2ENGENHARIAS
   ROTEADOR SPA - GITHUB PAGES
===================================================== */

import { renderizarPainel } from './painel.js';
import { renderizarEmpresas } from './empresas.js';
import { renderizarEmpreendimentos } from './empreendimentos.js';
import { renderizarServicos } from './servicos.js';
import { renderizarRelatorios } from './relatorio.js';

// Caminho-base do projeto no GitHub Pages
const BASE_URL = new URL('../', import.meta.url).pathname;

// Rotas da aplicação
const rotas = {
    '/': renderizarPainel,
    '/painel': renderizarPainel,
    '/empresas': renderizarEmpresas,
    '/empreendimentos': renderizarEmpreendimentos,
    '/servicos': renderizarServicos,
    '/relatorio': renderizarRelatorios
};

// Normaliza o endereço da rota
function normalizarRota(caminho) {
    if (!caminho) return '/';

    caminho = caminho.split('?')[0].replace(/\/+$/, '');

    if (BASE_URL !== '/' && caminho.startsWith(BASE_URL)) {
        caminho = caminho.slice(BASE_URL.length - 1);
    }

    if (!caminho.startsWith('/')) {
        caminho = '/' + caminho;
    }

    return caminho || '/';
}

// Obtém a rota atual
function obterRotaAtual() {
    const hash = window.location.hash;

    if (hash.startsWith('#/')) {
        return normalizarRota(hash.slice(1));
    }

    return '/';
}

// Carrega a tela solicitada
export async function carregarRota() {
    const caminho = obterRotaAtual();
    const renderizar = rotas[caminho] || renderizarPainel;

    const app = document.getElementById('app');

    if (!app) {
        console.error('Elemento #app não encontrado no index.html');
        return;
    }

    try {
        await renderizar();
        window.scrollTo(0, 0);
    } catch (erro) {
        console.error('Erro ao carregar rota:', caminho, erro);

        app.innerHTML = `
            <div class="container py-5">
                <div class="alert alert-danger">
                    <h4>Erro ao carregar a página</h4>
                    <p>Não foi possível abrir o módulo solicitado.</p>
                    <button class="btn btn-primary"
                        onclick="location.hash='#/'">
                        Voltar ao painel
                    </button>
                </div>
            </div>
        `;
    }
}

// Navegação SPA
document.addEventListener('click', evento => {
    const link = evento.target.closest('a[data-link]');

    if (!link) return;

    if (link.target === '_blank' || link.hasAttribute('download')) {
        return;
    }

    const destino = new URL(link.href, window.location.href);

    if (destino.origin !== window.location.origin) return;

    evento.preventDefault();

    let rota = link.dataset.route;

    if (!rota && destino.hash.startsWith('#/')) {
        rota = destino.hash.slice(1);
    }

    if (!rota) {
        rota = destino.pathname;

        if (BASE_URL !== '/' && rota.startsWith(BASE_URL)) {
            rota = rota.slice(BASE_URL.length - 1);
        }
    }

    rota = normalizarRota(rota);

    if (rota === obterRotaAtual()) return;

    window.location.hash = '#' + rota;
});

// Atualização da rota
window.addEventListener('hashchange', carregarRota);
