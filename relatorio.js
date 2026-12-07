/* =====================================================
   W3M2ENGENHARIAS
   MÓDULO DE RELATÓRIOS
===================================================== */

import { API } from './api.js';


// =====================================================
// RENDERIZAR TELA
// =====================================================

export async function renderizarRelatorios() {

    const app = document.getElementById('app');

    app.innerHTML = `

        <div class="mb-4">

            <h2 class="fw-bold">
                <i class="bi bi-file-earmark-text"></i>
                Relatórios de Vistorias
            </h2>

            <p class="text-muted">
                Consulte e acompanhe os serviços registrados.
            </p>

        </div>


        <!-- FILTROS -->

        <div class="card mb-4">

            <div class="card-header bg-white fw-bold">
                <i class="bi bi-funnel"></i>
                Filtros de Consulta
            </div>

            <div class="card-body">

                <div class="row g-3">

                    <div class="col-md-4">

                        <label class="form-label">
                            Empreendimento
                        </label>

                        <select id="filtroEmpreendimento"
                                class="form-select">

                            <option value="">
                                Todos
                            </option>

                        </select>

                    </div>


                    <div class="col-md-4">

                        <label class="form-label">
                            Status
                        </label>

                        <select id="filtroStatus"
                                class="form-select">

                            <option value="">
                                Todos
                            </option>

                            <option value="Pendente">
                                Pendente
                            </option>

                            <option value="Em andamento">
                                Em andamento
                            </option>

                            <option value="Concluído">
                                Concluído
                            </option>

                        </select>

                    </div>


                    <div class="col-md-4">

                        <label class="form-label">
                            Data inicial
                        </label>

                        <input type="date"
                               id="dataInicial"
                               class="form-control">

                    </div>


                    <div class="col-md-4">

                        <label class="form-label">
                            Data final
                        </label>

                        <input type="date"
                               id="dataFinal"
                               class="form-control">

                    </div>


                    <div class="col-12">

                        <button id="btnFiltrar"
                                class="btn btn-primary">

                            <i class="bi bi-search"></i>
                            Filtrar

                        </button>

                        <button id="btnLimpar"
                                class="btn btn-outline-secondary">

                            <i class="bi bi-arrow-counterclockwise"></i>
                            Limpar

                        </button>

                        <button id="btnImprimir"
                                class="btn btn-success">

                            <i class="bi bi-printer"></i>
                            Imprimir Relatório

                        </button>

                    </div>

                </div>

            </div>

        </div>


        <!-- INDICADORES -->

        <div class="row g-3 mb-4">

            <div class="col-6 col-md-4">

                <div class="card indicador-card">

                    <div class="card-body">

                        <p class="text-muted mb-1">
                            Total de Vistorias
                        </p>

                        <h3 id="totalRelatorios">0</h3>

                    </div>

                </div>

            </div>


            <div class="col-6 col-md-4">

                <div class="card indicador-card">

                    <div class="card-body">

                        <p class="text-muted mb-1">
                            Pendentes
                        </p>

                        <h3 id="totalPendentes">0</h3>

                    </div>

                </div>

            </div>


            <div class="col-6 col-md-4">

                <div class="card indicador-card">

                    <div class="card-body">

                        <p class="text-muted mb-1">
                            Concluídas
                        </p>

                        <h3 id="totalConcluidas">0</h3>

                    </div>

                </div>

            </div>

        </div>


        <!-- MENSAGEM -->

        <div id="mensagemRelatorio"
             class="alert"
             hidden>
        </div>


        <!-- TABELA -->

        <div class="card" id="areaRelatorio">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-table"></i>
                Resultado da Consulta

            </div>

            <div class="card-body">

                <div class="table-responsive">

                    <table class="table table-hover">

                        <thead>

                            <tr>
                                <th>Empreendimento</th>
                                <th>Serviço</th>
                                <th>Data</th>
                                <th>Responsável</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody id="listaRelatorios">

                            <tr>
                                <td colspan="5"
                                    class="text-center">
                                    Carregando...
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    // CARREGAR DADOS

    await carregarEmpreendimentos();

    await carregarRelatorios();


    // EVENTOS

    document.getElementById('btnFiltrar')
        .addEventListener('click', filtrarRelatorios);

    document.getElementById('btnLimpar')
        .addEventListener('click', limparFiltros);

    document.getElementById('btnImprimir')
        .addEventListener('click', () => window.print());

}


// =====================================================
// VARIÁVEIS
// =====================================================

let todosRelatorios = [];


// =====================================================
// CARREGAR EMPREENDIMENTOS
// =====================================================

async function carregarEmpreendimentos() {

    const select = document.getElementById(
        'filtroEmpreendimento'
    );

    try {

        const empreendimentos =
            await API.listarEmpreendimentos();

        empreendimentos.forEach(item => {

            const opcao = document.createElement('option');

            opcao.value = item.id;

            opcao.textContent = item.nome;

            select.appendChild(opcao);

        });

    } catch (erro) {

        mostrarMensagem(
            'Não foi possível carregar os empreendimentos.',
            'danger'
        );

    }

}


// =====================================================
// CARREGAR RELATÓRIOS
// =====================================================

async function carregarRelatorios() {

    try {

        todosRelatorios = await API.listarServicos();

        exibirRelatorios(todosRelatorios);

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            'Erro ao carregar os relatórios.',
            'danger'
        );

    }

}


// =====================================================
// FILTRAR RELATÓRIOS
// =====================================================

function filtrarRelatorios() {

    const empreendimento = document.getElementById(
        'filtroEmpreendimento'
    ).value;

    const status = document.getElementById(
        'filtroStatus'
    ).value;

    const inicial = document.getElementById(
        'dataInicial'
    ).value;

    const final = document.getElementById(
        'dataFinal'
    ).value;


    if (inicial && final && inicial > final) {

        mostrarMensagem(
            'A data inicial não pode ser posterior à data final.',
            'warning'
        );

        return;

    }


    const filtrados = todosRelatorios.filter(item => {

        const correspondeEmpreendimento =
            !empreendimento ||
            String(item.empreendimentoId) === empreendimento;

        const correspondeStatus =
            !status || item.status === status;

        const correspondeDataInicial =
            !inicial || item.data >= inicial;

        const correspondeDataFinal =
            !final || item.data <= final;


        return (
            correspondeEmpreendimento &&
            correspondeStatus &&
            correspondeDataInicial &&
            correspondeDataFinal
        );

    });


    exibirRelatorios(filtrados);

}


// =====================================================
// EXIBIR RELATÓRIOS
// =====================================================

function exibirRelatorios(relatorios) {

    const tabela = document.getElementById(
        'listaRelatorios'
    );


    document.getElementById('totalRelatorios')
        .textContent = relatorios.length;

    document.getElementById('totalPendentes')
        .textContent = relatorios.filter(
            item => item.status === 'Pendente'
        ).length;

    document.getElementById('totalConcluidas')
        .textContent = relatorios.filter(
            item => item.status === 'Concluído'
        ).length;


    if (relatorios.length === 0) {

        tabela.innerHTML = `

            <tr>

                <td colspan="5"
                    class="text-center text-muted">

                    Nenhum registro encontrado.

                </td>

            </tr>

        `;

        return;

    }


    tabela.innerHTML = relatorios.map(item => `

        <tr>

            <td>
                <strong>
                    ${escaparHTML(item.empreendimentoNome)}
                </strong>
            </td>

            <td>
                ${escaparHTML(item.tipo)}
            </td>

            <td>
                ${formatarData(item.data)}
            </td>

            <td>
                ${escaparHTML(item.responsavel || '-')}
            </td>

            <td>
                ${criarBadge(item.status)}
            </td>

        </tr>

    `).join('');

}


// =====================================================
// LIMPAR FILTROS
// =====================================================

function limparFiltros() {

    document.getElementById('filtroEmpreendimento').value = '';

    document.getElementById('filtroStatus').value = '';

    document.getElementById('dataInicial').value = '';

    document.getElementById('dataFinal').value = '';

    exibirRelatorios(todosRelatorios);

}


// =====================================================
// FORMATAR DATA
// =====================================================

function formatarData(data) {

    if (!data) return '-';

    const partes = data.split('-');

    if (partes.length !== 3) {
        return escaparHTML(data);
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


// =====================================================
// BADGE DE STATUS
// =====================================================

function criarBadge(status) {

    const cores = {

        'Pendente': 'warning',

        'Em andamento': 'primary',

        'Concluído': 'success'

    };

    const cor = cores[status] || 'secondary';

    return `
        <span class="badge bg-${cor}">
            ${escaparHTML(status || 'Não informado')}
        </span>
    `;

}


// =====================================================
// MENSAGENS
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById(
        'mensagemRelatorio'
    );

    mensagem.className = `alert alert-${tipo}`;

    mensagem.textContent = texto;

    mensagem.hidden = false;

}


// =====================================================
// PROTEÇÃO CONTRA HTML INDEVIDO
// =====================================================

function escaparHTML(valor) {

    return String(valor ?? '').replace(/[&<>"']/g, caractere => ({

        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'

    })[caractere]);

}
