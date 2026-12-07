/* =====================================================
   W3M2ENGENHARIAS
   PAINEL PRINCIPAL - SPA
===================================================== */

import { API } from './api.js';

// =====================================================
// RENDERIZAR PAINEL
// =====================================================

export async function renderizarPainel() {

    const app = document.getElementById('app');

    if (!app) {
        console.error('Elemento #app não encontrado.');
        return;
    }

    app.innerHTML = `

        <section class="hero mb-4 p-4 rounded">

            <div class="row align-items-center">

                <div class="col-md-8">

                    <span class="badge bg-warning text-dark mb-3">
                        SISTEMA DE GESTÃO TÉCNICA
                    </span>

                    <h1 class="fw-bold">
                        Gestão de Vistorias Técnicas
                    </h1>

                    <p>
                        Organize empresas, empreendimentos e
                        acompanhe os registros de vistorias técnicas.
                    </p>

                    <a href="#/servicos"
                       class="btn btn-warning fw-bold">

                        <i class="bi bi-plus-circle"></i>
                        Registrar Vistoria

                    </a>

                    <a href="#/relatorio"
                       class="btn btn-outline-light ms-2">

                        <i class="bi bi-file-earmark-text"></i>
                        Relatórios

                    </a>

                </div>

                <div class="col-md-4 text-center d-none d-md-block">

                    <i class="bi bi-building-check"
                       style="font-size:100px">
                    </i>

                </div>

            </div>

        </section>

        <section class="mb-4">

            <h4 class="fw-bold mb-3">
                <i class="bi bi-speedometer2"></i>
                Painel de Controle
            </h4>

            <div class="row g-3">

                ${criarIndicador('Empresas', 'totalEmpresas', 'bi-buildings')}

                ${criarIndicador('Empreendimentos', 'totalEmpreendimentos', 'bi-building')}

                ${criarIndicador('Imóveis', 'totalImoveis', 'bi-house-door')}

                ${criarIndicador('Equipes', 'totalEquipes', 'bi-people')}

                ${criarIndicador('Técnicos', 'totalTecnicos', 'bi-person-badge')}

                ${criarIndicador('Vistorias', 'totalServicos', 'bi-clipboard-check')}

            </div>

        </section>

        <section class="mb-4">

            <h4 class="fw-bold mb-3">
                <i class="bi bi-grid"></i>
                Módulos do Sistema
            </h4>

            <div class="row g-3">

                ${criarModulo(
                    'Empresas',
                    'Gerencie as empresas cadastradas.',
                    'bi-buildings',
                    '/empresas'
                )}

                ${criarModulo(
                    'Empreendimentos',
                    'Consulte os empreendimentos cadastrados.',
                    'bi-building',
                    '/empreendimentos'
                )}

                ${criarModulo(
                    'Imóveis',
                    'Gerencie imóveis e apartamentos.',
                    'bi-house-door',
                    '/imoveis'
                )}

                ${criarModulo(
                    'Equipes',
                    'Organize as equipes técnicas.',
                    'bi-people',
                    '/equipes'
                )}

                ${criarModulo(
                    'Técnicos',
                    'Gerencie os profissionais responsáveis.',
                    'bi-person-badge',
                    '/tecnicos'
                )}

                ${criarModulo(
                    'Serviços e Vistorias',
                    'Registre e acompanhe as vistorias.',
                    'bi-clipboard-check',
                    '/servicos'
                )}

                ${criarModulo(
                    'Relatórios',
                    'Consulte os registros e resultados.',
                    'bi-file-earmark-text',
                    '/relatorio'
                )}

            </div>

        </section>

        <div id="mensagemPainel"
             class="alert"
             hidden>
        </div>

        <div class="card border-0 shadow-sm">

            <div class="card-body d-flex align-items-center gap-3">

                <i class="bi bi-shield-check fs-2 text-primary"></i>

                <div>

                    <h6 class="fw-bold mb-1">
                        W3M2Engenharias
                    </h6>

                    <p class="text-muted small mb-0">
                        Plataforma de Gestão Técnica e Qualidade.
                    </p>

                </div>

            </div>

        </div>

    `;

    await carregarIndicadores();
}

// =====================================================
// CRIAR INDICADORES
// =====================================================

function criarIndicador(titulo, id, icone) {

    return `
        <div class="col-6 col-lg-4 col-xl-2">

            <div class="card indicador-card h-100">

                <div class="card-body">

                    <i class="bi ${icone} indicador-icon"></i>

                    <p class="text-muted mb-1">${titulo}</p>

                    <h3 id="${id}">-</h3>

                </div>

            </div>

        </div>
    `;
}

// =====================================================
// CRIAR MÓDULOS
// =====================================================

function criarModulo(titulo, descricao, icone, rota) {

    return `
        <div class="col-md-6 col-lg-4">

            <a href="#${rota}"
               class="text-decoration-none">

                <div class="card modulo-card h-100">

                    <div class="card-body">

                        <i class="bi ${icone} modulo-icon"></i>

                        <h5 class="fw-bold mt-3">${titulo}</h5>

                        <p class="text-muted">${descricao}</p>

                        <span class="text-primary fw-bold">
                            Acessar módulo
                        </span>

                    </div>

                </div>

            </a>

        </div>
    `;
}

// =====================================================
// CARREGAR INDICADORES
// =====================================================

async function carregarIndicadores() {

    const consultas = [
        ['totalEmpresas', 'listarEmpresas'],
        ['totalEmpreendimentos', 'listarEmpreendimentos'],
        ['totalImoveis', 'listarImoveis'],
        ['totalEquipes', 'listarEquipes'],
        ['totalTecnicos', 'listarTecnicos'],
        ['totalServicos', 'listarServicos']
    ];

    const resultados = await Promise.allSettled(

        consultas.map(async ([id, metodo]) => {

            if (typeof API[metodo] !== 'function') {
                throw new Error(`Método API.${metodo} não encontrado.`);
            }

            const dados = await API[metodo]();

            if (!Array.isArray(dados)) {
                throw new Error(`Resposta inválida em API.${metodo}.`);
            }

            atualizarIndicador(id, dados.length);

        })

    );

    const falhas = resultados.filter(
        resultado => resultado.status === 'rejected'
    );

    if (falhas.length > 0) {

        console.error('Falhas nos indicadores:', falhas);

        const mensagem = document.getElementById('mensagemPainel');

        if (mensagem) {

            mensagem.className = 'alert alert-warning';

            mensagem.textContent =
                `${falhas.length} indicador(es) não puderam ser carregados. Verifique a API.`;

            mensagem.hidden = false;

        }

    }

}

// =====================================================
// ATUALIZAR INDICADOR
// =====================================================

function atualizarIndicador(id, valor) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor;
    }

}
