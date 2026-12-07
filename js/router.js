
/* =====================================================
   W3M2ENGENHARIAS
   ROTEADOR SPA
   GITHUB PAGES + HASH ROUTER
===================================================== */

// =====================================================
// IMPORTAR MÓDULOS
// =====================================================

import { renderizarPainel } from './painel.js';
import { renderizarEmpresas } from './empresas.js';
import { renderizarEmpreendimentos } from './empreendimentos.js';
import { renderizarServicos } from './servicos.js';
import { renderizarRelatorios } from './relatorio.js';

// =====================================================
// ROTAS DISPONÍVEIS
// =====================================================

const rotas = {

    '/': renderizarPainel,

    '/painel': renderizarPainel,

    '/empresas': renderizarEmpresas,

    '/empreendimentos': renderizarEmpreendimentos,

    '/servicos': renderizarServicos,

    '/relatorio': renderizarRelatorios

};

// =====================================================
// NORMALIZAR ROTA
// =====================================================

function normalizarRota(caminho) {

    if (!caminho) return '/';

    caminho = caminho.split('?')[0];

    caminho = caminho.replace(/\/+$/, '');

    if (!caminho.startsWith('/')) {

        caminho = '/' + caminho;

    }

    return caminho || '/';

}

// =====================================================
// OBTER ROTA ATUAL
// =====================================================

function obterRotaAtual() {

    const hash = window.location.hash;

    if (!hash || !hash.startsWith('#/')) {

        return '/';

    }

    return normalizarRota(hash.substring(1));

}

// =====================================================
// CARREGAR ROTA
// =====================================================

export async function carregarRota() {

    const app = document.getElementById('app');

    if (!app) {

        console.error('Elemento #app não encontrado.');

        return;

    }

    const caminho = obterRotaAtual();

    const renderizar = rotas[caminho];

    if (!renderizar) {

        app.innerHTML = `
            <div class="container py-5">

                <div class="alert alert-warning">

                    <h4>
                        <i class="bi bi-exclamation-triangle"></i>
                        Página não encontrada
                    </h4>

                    <p>
                        O módulo solicitado ainda não está disponível.
                    </p>

                    <a href="#/" class="btn btn-primary">
                        Voltar ao painel
                    </a>

                </div>

            </div>
        `;

        return;

    }

    try {

        app.innerHTML = `
            <div class="text-center py-5">
                <div class="spinner-border text-primary"></div>
                <p class="mt-3">Carregando módulo...</p>
            </div>
        `;

        await renderizar();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (erro) {

        console.error(
            'Erro ao carregar rota:',
            caminho,
            erro
        );

        app.innerHTML = `
            <div class="alert alert-danger">

                <h4>
                    <i class="bi bi-exclamation-circle"></i>
                    Erro ao carregar módulo
                </h4>

                <p>
                    Verifique o arquivo JavaScript correspondente.
                </p>

                <a href="#/" class="btn btn-primary">
                    Voltar ao painel
                </a>

            </div>
        `;

    }

}

// =====================================================
// NAVEGAÇÃO SPA
// =====================================================

document.addEventListener('click', evento => {

    const link = evento.target.closest('a[data-link]');

    if (!link) return;

    if (
        link.target === '_blank' ||
        link.hasAttribute('download')
    ) {
        return;
    }

    const destino = new URL(
        link.href,
        window.location.href
    );

    if (destino.origin !== window.location.origin) {

        return;

    }

    if (!destino.hash.startsWith('#/')) {

        return;

    }

    evento.preventDefault();

    if (destino.hash === window.location.hash) {

        return;

    }

    window.location.hash = destino.hash;

});

// =====================================================
// BOTÕES VOLTAR E AVANÇAR
// =====================================================

window.addEventListener('hashchange', carregarRota);

window.addEventListener('popstate', carregarRota);
