
/* =====================================================
   W3M2ENGENHARIAS
   MÓDULO DE EMPREENDIMENTOS
===================================================== */

import { API } from './api.js';


// =====================================================
// RENDERIZAR TELA
// =====================================================

export async function renderizarEmpreendimentos() {

    const app = document.getElementById('app');

    app.innerHTML = `

        <div class="mb-4">

            <h2 class="fw-bold">
                <i class="bi bi-building"></i>
                Empreendimentos
            </h2>

            <p class="text-muted">
                Cadastro e gerenciamento de empreendimentos.
            </p>

        </div>


        <!-- FORMULÁRIO -->

        <div class="card mb-4">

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
                                required
                            >

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Empresa Responsável *
                            </label>

                            <select
                                id="empresaEmpreendimento"
                                class="form-select"
                                required
                            >

                                <option value="">
                                    Selecione uma empresa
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
                                placeholder="Endereço"
                            >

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
                                placeholder="Cidade"
                            >

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Estado
                            </label>

                            <input
                                type="text"
                                id="estadoEmpreendimento"
                                class="form-control"
                                maxlength="2"
                                placeholder="UF"
                            >

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Tipo de Empreendimento
                            </label>

                            <select
                                id="tipoEmpreendimento"
                                class="form-select"
                            >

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
                                class="btn btn-primary"
                            >

                                <i class="bi bi-save"></i>
                                Salvar Empreendimento

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>


        <!-- MENSAGEM -->

        <div id="mensagemEmpreendimento"
             class="alert"
             hidden>
        </div>


        <!-- LISTAGEM -->

        <div class="card">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-list-ul text-primary"></i>
                Empreendimentos Cadastrados

            </div>

            <div class="card-body">

                <div class="table-responsive">

                    <table class="table table-hover">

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
                                    Carregando...
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;


    // CARREGAR EMPRESAS NO SELECT

    await carregarEmpresas();


    // EVENTO DO FORMULÁRIO

    document
        .getElementById('formEmpreendimento')
        .addEventListener(
            'submit',
            cadastrarEmpreendimento
        );


    // LISTAR EMPREENDIMENTOS

    await listarEmpreendimentos();

}


// =====================================================
// CARREGAR EMPRESAS
// =====================================================

async function carregarEmpresas() {

    const select = document.getElementById(
        'empresaEmpreendimento'
    );

    try {

        const empresas = await API.listarEmpresas();

        empresas.forEach(empresa => {

            const opcao = document.createElement('option');

            opcao.value = empresa.id;

            opcao.textContent = empresa.nome;

            select.appendChild(opcao);

        });

    } catch (erro) {

        mostrarMensagem(
            'Não foi possível carregar as empresas.',
            'danger'
        );

    }

}


// =====================================================
// CADASTRAR EMPREENDIMENTO
// =====================================================

async function cadastrarEmpreendimento(evento) {

    evento.preventDefault();

    const selectEmpresa = document.getElementById(
        'empresaEmpreendimento'
    );

    const empresaSelecionada =
        selectEmpresa.options[selectEmpresa.selectedIndex];


    const dados = {

        nome: document
            .getElementById('nomeEmpreendimento')
            .value.trim(),

        empresaId: selectEmpresa.value,

        empresaNome: empresaSelecionada.textContent,

        endereco: document
            .getElementById('enderecoEmpreendimento')
            .value.trim(),

        cidade: document
            .getElementById('cidadeEmpreendimento')
            .value.trim(),

        estado: document
            .getElementById('estadoEmpreendimento')
            .value.trim().toUpperCase(),

        tipo: document
            .getElementById('tipoEmpreendimento')
            .value,

        dataCadastro: new Date().toISOString()

    };


    if (!dados.nome || !dados.empresaId) {

        mostrarMensagem(
            'Preencha o nome e selecione a empresa responsável.',
            'warning'
        );

        return;

    }


    try {

        await API.cadastrarEmpreendimento(dados);

        mostrarMensagem(
            'Empreendimento cadastrado com sucesso!',
            'success'
        );

        document
            .getElementById('formEmpreendimento')
            .reset();

        await listarEmpreendimentos();

    } catch (erro) {

        mostrarMensagem(
            erro.message,
            'danger'
        );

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


        if (empreendimentos.length === 0) {

            tabela.innerHTML = `

                <tr>

                    <td colspan="5"
                        class="text-center text-muted">

                        Nenhum empreendimento cadastrado.

                    </td>

                </tr>

            `;

            return;

        }


        tabela.innerHTML = empreendimentos.map(item => `

            <tr>

                <td>
                    <strong>${escaparHTML(item.nome)}</strong>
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
                        class="btn btn-sm btn-danger"
                        data-excluir="${escaparHTML(item.id)}"
                        title="Excluir empreendimento">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `).join('');


        tabela.querySelectorAll('[data-excluir]')
            .forEach(botao => {

                botao.addEventListener('click', () => {

                    excluirEmpreendimento(
                        botao.dataset.excluir
                    );

                });

            });

    } catch (erro) {

        console.error(erro);

        tabela.innerHTML = `

            <tr>

                <td colspan="5"
                    class="text-center text-danger">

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

    const confirmar = confirm(
        'Deseja realmente excluir este empreendimento?'
    );

    if (!confirmar) return;

    try {

        await API.excluirEmpreendimento(id);

        mostrarMensagem(
            'Empreendimento excluído com sucesso!',
            'success'
        );

        await listarEmpreendimentos();

    } catch (erro) {

        mostrarMensagem(
            erro.message,
            'danger'
        );

    }

}


// =====================================================
// MENSAGENS
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById(
        'mensagemEmpreendimento'
    );

    mensagem.className = `alert alert-${tipo}`;

    mensagem.textContent = texto;

    mensagem.hidden = false;

}


// =====================================================
// PROTEÇÃO CONTRA HTML INDEVIDO
// =====================================================

function escaparHTML(valor) {

    return String(valor).replace(/[&<>"']/g, caractere => ({

        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'

    })[caractere]);

}
