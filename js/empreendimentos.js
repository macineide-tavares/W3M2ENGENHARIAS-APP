// =====================================================
// W3M2ENGENHARIAS
// MÓDULO DE EMPREENDIMENTOS
// SPA + BOOTSTRAP + GITHUB PAGES
// =====================================================

import { API } from './api.js';


// =====================================================
// RENDERIZAR TELA
// =====================================================

export async function renderizarEmpreendimentos() {

    const app = document.getElementById('app');

    if (!app) {
        console.error('Elemento #app não encontrado.');
        return;
    }

    app.innerHTML = `

        <div class="d-flex justify-content-between
                    align-items-center flex-wrap gap-2 mb-4">

            <div>

                <h2 class="fw-bold">
                    <i class="bi bi-building"></i>
                    Empreendimentos
                </h2>

                <p class="text-muted">
                    Cadastro e gerenciamento de empreendimentos.
                </p>

            </div>

        </div>


        <!-- FORMULÁRIO -->

        <div class="card mb-4 shadow-sm">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-plus-circle text-primary"></i>
                Cadastrar Empreendimento

            </div>

            <div class="card-body">

                <form id="formEmpreendimento">

                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="form-label">
                                Nome do Empreendimento *
                            </label>

                            <input
                                type="text"
                                id="nomeEmpreendimento"
                                class="form-control"
                                maxlength="120"
                                placeholder="Nome do empreendimento"
                                required>

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Empresa Responsável *
                            </label>

                            <select
                                id="empresaEmpreendimento"
                                class="form-select"
                                required>

                                <option value="">
                                    Carregando empresas...
                                </option>

                            </select>

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Endereço
                            </label>

                            <input
                                type="text"
                                id="enderecoEmpreendimento"
                                class="form-control"
                                maxlength="200"
                                placeholder="Endereço">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Cidade
                            </label>

                            <input
                                type="text"
                                id="cidadeEmpreendimento"
                                class="form-control"
                                maxlength="100"
                                placeholder="Cidade">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Estado (UF)
                            </label>

                            <input
                                type="text"
                                id="estadoEmpreendimento"
                                class="form-control"
                                maxlength="2"
                                placeholder="UF">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Tipo de Empreendimento
                            </label>

                            <select
                                id="tipoEmpreendimento"
                                class="form-select">

                                <option value="">
                                    Selecione
                                </option>

                                <option value="Residencial">
                                    Residencial
                                </option>

                                <option value="Comercial">
                                    Comercial
                                </option>

                                <option value="Industrial">
                                    Industrial
                                </option>

                                <option value="Público">
                                    Público
                                </option>

                                <option value="Outro">
                                    Outro
                                </option>

                            </select>

                        </div>


                        <div class="col-12">

                            <button
                                type="submit"
                                class="btn btn-primary">

                                <i class="bi bi-save"></i>
                                Salvar Empreendimento

                            </button>

                            <button
                                type="reset"
                                class="btn btn-outline-secondary ms-2">

                                <i class="bi bi-eraser"></i>
                                Limpar

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>


        <!-- MENSAGEM -->

        <div
            id="mensagemEmpreendimento"
            class="alert"
            role="alert"
            hidden>
        </div>


        <!-- LISTAGEM -->

        <div class="card shadow-sm">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-list-ul text-primary"></i>
                Empreendimentos Cadastrados

            </div>

            <div class="card-body">

                <div class="table-responsive">

                    <table class="table table-hover table-striped align-middle">

                        <thead>

                            <tr>
                                <th>Empreendimento</th>
                                <th>Empresa</th>
                                <th>Cidade</th>
                                <th>Tipo</th>
                                <th>Ações</th>
                            </tr>

                        </thead>

                        <tbody id="listaEmpreendimentos">

                            <tr>
                                <td colspan="5"
                                    class="text-center">

                                    <span class="spinner-border spinner-border-sm"></span>
                                    Carregando...

                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    // CARREGAR EMPRESAS

    await carregarEmpresas();


    // CADASTRO

    document
        .getElementById('formEmpreendimento')
        .addEventListener(
            'submit',
            cadastrarEmpreendimento
        );


    // LISTAGEM

    await listarEmpreendimentos();

}


// =====================================================
// CARREGAR EMPRESAS NO SELECT
// =====================================================

async function carregarEmpresas() {

    const select = document.getElementById(
        'empresaEmpreendimento'
    );

    try {

        const empresas = await API.listarEmpresas();

        if (!Array.isArray(empresas)) {
            throw new Error('Resposta inválida da API.');
        }

        select.innerHTML = `
            <option value="">
                Selecione uma empresa
            </option>
        `;

        empresas.forEach(empresa => {

            const opcao = document.createElement('option');

            opcao.value = empresa.id;

            opcao.textContent = empresa.nome;

            select.appendChild(opcao);

        });

        if (empresas.length === 0) {

            select.innerHTML = `
                <option value="">
                    Cadastre uma empresa primeiro
                </option>
            `;

        }

    } catch (erro) {

        console.error('Erro ao carregar empresas:', erro);

        select.innerHTML = `
            <option value="">
                Erro ao carregar empresas
            </option>
        `;

        mostrarMensagem(
            'Não foi possível carregar as empresas. Verifique a API.',
            'danger'
        );

    }

}


// =====================================================
// CADASTRAR EMPREENDIMENTO
// =====================================================

async function cadastrarEmpreendimento(evento) {

    evento.preventDefault();

    const formulario = document.getElementById(
        'formEmpreendimento'
    );

    const selectEmpresa = document.getElementById(
        'empresaEmpreendimento'
    );

    const empresaId = selectEmpresa.value;

    const empresaSelecionada =
        selectEmpresa.options[selectEmpresa.selectedIndex];

    const dados = {

        nome: document
            .getElementById('nomeEmpreendimento')
            .value.trim(),

        empresaId: empresaId,

        empresaNome: empresaSelecionada
            ? empresaSelecionada.textContent
            : '',

        endereco: document
            .getElementById('enderecoEmpreendimento')
            .value.trim(),

        cidade: document
            .getElementById('cidadeEmpreendimento')
            .value.trim(),

        estado: document
            .getElementById('estadoEmpreendimento')
            .value.trim()
            .toUpperCase(),

        tipo: document
            .getElementById('tipoEmpreendimento')
            .value,

        dataCadastro: new Date().toISOString()

    };


    // VALIDAR CAMPOS

    if (!dados.nome) {

        mostrarMensagem(
            'Informe o nome do empreendimento.',
            'warning'
        );

        return;

    }

    if (!dados.empresaId) {

        mostrarMensagem(
            'Selecione a empresa responsável.',
            'warning'
        );

        return;

    }


    // ENVIAR PARA API

    try {

        const botao = formulario.querySelector(
            'button[type="submit"]'
        );

        botao.disabled = true;

        botao.innerHTML = `
            <span class="spinner-border spinner-border-sm"></span>
            Salvando...
        `;

        await API.cadastrarEmpreendimento(dados);

        mostrarMensagem(
            'Empreendimento cadastrado com sucesso!',
            'success'
        );

        formulario.reset();

        await listarEmpreendimentos();

    } catch (erro) {

        console.error(
            'Erro ao cadastrar empreendimento:',
            erro
        );

        mostrarMensagem(
            erro.message || 'Não foi possível cadastrar o empreendimento.',
            'danger'
        );

    } finally {

        const botao = formulario.querySelector(
            'button[type="submit"]'
        );

        botao.disabled = false;

        botao.innerHTML = `
            <i class="bi bi-save"></i>
            Salvar Empreendimento
        `;

    }

}


// =====================================================
// LISTAR EMPREENDIMENTOS
// =====================================================

async function listarEmpreendimentos() {

    const tabela = document.getElementById(
        'listaEmpreendimentos'
    );

    try {

        const empreendimentos =
            await API.listarEmpreendimentos();

        if (!Array.isArray(empreendimentos)) {
            throw new Error('Resposta inválida da API.');
        }

        if (empreendimentos.length === 0) {

            tabela.innerHTML = `
                <tr>
                    <td colspan="5"
                        class="text-center text-muted">

                        <i class="bi bi-building"></i>
                        Nenhum empreendimento cadastrado.

                    </td>
                </tr>
            `;

            return;

        }

        tabela.innerHTML = empreendimentos.map(item => `

            <tr>

                <td>
                    <strong>
                        ${escaparHTML(item.nome)}
                    </strong>
                </td>

                <td>
                    ${escaparHTML(item.empresaNome || '-')}
                </td>

                <td>
                    ${escaparHTML(item.cidade || '-')}
                </td>

                <td>
                    ${escaparHTML(item.tipo || '-')}
                </td>

                <td>

                    <button
                        type="button"
                        class="btn btn-sm btn-danger"
                        data-excluir="${escaparHTML(item.id)}"
                        title="Excluir empreendimento"
                        aria-label="Excluir empreendimento">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `).join('');


        // EVENTOS DOS BOTÕES DE EXCLUSÃO

        tabela.querySelectorAll('[data-excluir]')
            .forEach(botao => {

                botao.addEventListener('click', () => {

                    excluirEmpreendimento(
                        botao.dataset.excluir
                    );

                });

            });

    } catch (erro) {

        console.error(
            'Erro ao listar empreendimentos:',
            erro
        );

        tabela.innerHTML = `
            <tr>
                <td colspan="5"
                    class="text-center text-danger">

                    <i class="bi bi-exclamation-triangle"></i>
                    Erro ao carregar empreendimentos.

                </td>
            </tr>
        `;

    }

}


// =====================================================
// EXCLUIR EMPREENDIMENTO
// =====================================================

async function excluirEmpreendimento(id) {

    if (!confirm(
        'Deseja realmente excluir este empreendimento?'
    )) {
        return;
    }

    try {

        await API.excluirEmpreendimento(id);

        mostrarMensagem(
            'Empreendimento excluído com sucesso!',
            'success'
        );

        await listarEmpreendimentos();

    } catch (erro) {

        console.error(
            'Erro ao excluir empreendimento:',
            erro
        );

        mostrarMensagem(
            erro.message || 'Não foi possível excluir o empreendimento.',
            'danger'
        );

    }

}


// =====================================================
// MENSAGENS DO SISTEMA
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById(
        'mensagemEmpreendimento'
    );

    if (!mensagem) return;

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

