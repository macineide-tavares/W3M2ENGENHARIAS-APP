/* =====================================================
   W3M2ENGENHARIAS
   MÓDULO DE SERVIÇOS E VISTORIAS
===================================================== */

import { API } from './api.js';


// =====================================================
// RENDERIZAR TELA
// =====================================================

export async function renderizarServicos() {

    const app = document.getElementById('app');

    app.innerHTML = `

        <div class="mb-4">

            <h2 class="fw-bold">
                <i class="bi bi-clipboard-check"></i>
                Serviços e Vistorias
            </h2>

            <p class="text-muted">
                Cadastro e acompanhamento de vistorias técnicas.
            </p>

        </div>


        <!-- FORMULÁRIO -->

        <div class="card mb-4">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-plus-circle text-primary"></i>
                Registrar Nova Vistoria

            </div>

            <div class="card-body">

                <form id="formServico">

                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="form-label">
                                Empreendimento *
                            </label>

                            <select
                                id="empreendimentoServico"
                                class="form-select"
                                required
                            >

                                <option value="">
                                    Selecione o empreendimento
                                </option>

                            </select>

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Tipo de Serviço *
                            </label>

                            <select
                                id="tipoServico"
                                class="form-select"
                                required
                            >

                                <option value="">
                                    Selecione
                                </option>

                                <option value="Vistoria Técnica">
                                    Vistoria Técnica
                                </option>

                                <option value="Inspeção Predial">
                                    Inspeção Predial
                                </option>

                                <option value="Avaliação Técnica">
                                    Avaliação Técnica
                                </option>

                                <option value="Controle de Qualidade">
                                    Controle de Qualidade
                                </option>

                                <option value="Acompanhamento de Obra">
                                    Acompanhamento de Obra
                                </option>

                                <option value="Outro">
                                    Outro
                                </option>

                            </select>

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Data da Vistoria *
                            </label>

                            <input
                                type="date"
                                id="dataServico"
                                class="form-control"
                                required
                            >

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Responsável Técnico
                            </label>

                            <input
                                type="text"
                                id="responsavelServico"
                                class="form-control"
                                maxlength="120"
                                placeholder="Nome do responsável"
                            >

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Status *
                            </label>

                            <select
                                id="statusServico"
                                class="form-select"
                                required
                            >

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


                        <div class="col-12">

                            <label class="form-label">
                                Descrição do Serviço *
                            </label>

                            <textarea
                                id="descricaoServico"
                                class="form-control"
                                rows="3"
                                maxlength="1000"
                                required
                                placeholder="Descreva o serviço ou a vistoria realizada..."
                            ></textarea>

                        </div>


                        <div class="col-12">

                            <label class="form-label">
                                Observações
                            </label>

                            <textarea
                                id="observacoesServico"
                                class="form-control"
                                rows="2"
                                maxlength="1000"
                                placeholder="Informações complementares..."
                            ></textarea>

                        </div>


                        <div class="col-12">

                            <button
                                type="submit"
                                class="btn btn-primary"
                            >

                                <i class="bi bi-save"></i>
                                Salvar Vistoria

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>


        <!-- MENSAGEM -->

        <div id="mensagemServico"
             class="alert"
             hidden>
        </div>


        <!-- LISTAGEM -->

        <div class="card">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-list-check text-primary"></i>
                Vistorias Registradas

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
                                <th>Ações</th>
                            </tr>

                        </thead>

                        <tbody id="listaServicos">

                            <tr>
                                <td colspan="6"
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


    // CARREGAR EMPREENDIMENTOS

    await carregarEmpreendimentos();


    // EVENTO DO FORMULÁRIO

    document
        .getElementById('formServico')
        .addEventListener('submit', cadastrarServico);


    // LISTAR SERVIÇOS

    await listarServicos();

}


// =====================================================
// CARREGAR EMPREENDIMENTOS
// =====================================================

async function carregarEmpreendimentos() {

    const select = document.getElementById(
        'empreendimentoServico'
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
// CADASTRAR SERVIÇO
// =====================================================

async function cadastrarServico(evento) {

    evento.preventDefault();

    const selectEmpreendimento = document.getElementById(
        'empreendimentoServico'
    );

    const opcaoSelecionada =
        selectEmpreendimento.options[
            selectEmpreendimento.selectedIndex
        ];


    const dados = {

        empreendimentoId: selectEmpreendimento.value,

        empreendimentoNome: opcaoSelecionada.textContent,

        tipo: document
            .getElementById('tipoServico')
            .value,

        data: document
            .getElementById('dataServico')
            .value,

        responsavel: document
            .getElementById('responsavelServico')
            .value.trim(),

        status: document
            .getElementById('statusServico')
            .value,

        descricao: document
            .getElementById('descricaoServico')
            .value.trim(),

        observacoes: document
            .getElementById('observacoesServico')
            .value.trim(),

        dataCadastro: new Date().toISOString()

    };


    if (
        !dados.empreendimentoId ||
        !dados.tipo ||
        !dados.data ||
        !dados.descricao
    ) {

        mostrarMensagem(
            'Preencha todos os campos obrigatórios.',
            'warning'
        );

        return;

    }


    try {

        await API.cadastrarServico(dados);

        mostrarMensagem(
            'Vistoria registrada com sucesso!',
            'success'
        );

        document
            .getElementById('formServico')
            .reset();

        await listarServicos();

    } catch (erro) {

        mostrarMensagem(
            erro.message,
            'danger'
        );

    }

}


// =====================================================
// LISTAR SERVIÇOS
// =====================================================

async function listarServicos() {

    const tabela = document.getElementById(
        'listaServicos'
    );

    try {

        const servicos = await API.listarServicos();


        if (servicos.length === 0) {

            tabela.innerHTML = `

                <tr>

                    <td colspan="6"
                        class="text-center text-muted">

                        Nenhuma vistoria registrada.

                    </td>

                </tr>

            `;

            return;

        }


        tabela.innerHTML = servicos.map(item => `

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

                <td>

                    <button
                        class="btn btn-sm btn-danger"
                        data-excluir="${escaparHTML(item.id)}"
                        title="Excluir vistoria">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `).join('');


        tabela.querySelectorAll('[data-excluir]')
            .forEach(botao => {

                botao.addEventListener('click', () => {

                    excluirServico(botao.dataset.excluir);

                });

            });

    } catch (erro) {

        console.error(erro);

        tabela.innerHTML = `

            <tr>

                <td colspan="6"
                    class="text-center text-danger">

                    Erro ao carregar vistorias.

                </td>

            </tr>

        `;

    }

}


// =====================================================
// EXCLUIR SERVIÇO
// =====================================================

async function excluirServico(id) {

    const confirmar = confirm(
        'Deseja realmente excluir esta vistoria?'
    );

    if (!confirmar) return;

    try {

        await API.excluirServico(id);

        mostrarMensagem(
            'Vistoria excluída com sucesso!',
            'success'
        );

        await listarServicos();

    } catch (erro) {

        mostrarMensagem(
            erro.message,
            'danger'
        );

    }

}


// =====================================================
// CRIAR BADGE DE STATUS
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
// FORMATAR DATA
// =====================================================

function formatarData(data) {

    if (!data) return '-';

    const partes = data.split('-');

    if (partes.length !== 3) return escaparHTML(data);

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


// =====================================================
// MENSAGENS
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById(
        'mensagemServico'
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
