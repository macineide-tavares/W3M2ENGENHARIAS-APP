
/* =====================================================
   W3M2ENGENHARIAS
   MÓDULO DE EMPRESAS
   CADASTRO + CONSULTA + EDIÇÃO + EXCLUSÃO
===================================================== */

import { API } from './api.js';

let empresasCache = [];

// =====================================================
// RENDERIZAR TELA
// =====================================================

export async function renderizarEmpresas() {

    const app = document.getElementById('app');

    app.innerHTML = `

        <div class="d-flex justify-content-between
                    align-items-center flex-wrap gap-2 mb-4">

            <div>
                <h2 class="fw-bold">
                    <i class="bi bi-buildings"></i>
                    Empresas
                </h2>

                <p class="text-muted">
                    Cadastro e gerenciamento de empresas.
                </p>
            </div>

        </div>

        <div id="mensagemEmpresa" class="alert" hidden></div>

        <!-- FORMULÁRIO -->

        <div class="card mb-4">

            <div class="card-header bg-white fw-bold">
                <i class="bi bi-plus-circle text-primary"></i>
                <span id="tituloFormulario">Cadastrar Empresa</span>
            </div>

            <div class="card-body">

                <form id="formEmpresa">

                    <input type="hidden" id="idEmpresa">

                    <div class="row g-3">

                        <div class="col-md-6">
                            <label class="form-label">Nome da Empresa *</label>
                            <input type="text" class="form-control"
                                id="nomeEmpresa" required maxlength="120">
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">CNPJ</label>
                            <input type="text" class="form-control"
                                id="cnpjEmpresa" maxlength="18"
                                placeholder="00.000.000/0000-00">
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">E-mail</label>
                            <input type="email" class="form-control"
                                id="emailEmpresa" maxlength="120">
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Telefone</label>
                            <input type="tel" class="form-control"
                                id="telefoneEmpresa" maxlength="15">
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Endereço</label>
                            <input type="text" class="form-control"
                                id="enderecoEmpresa" maxlength="200">
                        </div>

                        <div class="col-md-4">
                            <label class="form-label">Cidade</label>
                            <input type="text" class="form-control"
                                id="cidadeEmpresa" maxlength="100">
                        </div>

                        <div class="col-md-2">
                            <label class="form-label">Estado</label>

                            <select class="form-select" id="estadoEmpresa">
                                <option value="">UF</option>
                                ${[
                                    'AC','AL','AP','AM','BA','CE','DF',
                                    'ES','GO','MA','MT','MS','MG','PA',
                                    'PB','PR','PE','PI','RJ','RN','RS',
                                    'RO','RR','SC','SP','SE','TO'
                                ].map(uf => `
                                    <option value="${uf}">${uf}</option>
                                `).join('')}
                            </select>
                        </div>

                        <div class="col-md-4">
                            <label class="form-label">Status</label>

                            <select class="form-select" id="statusEmpresa">
                                <option value="Ativa">Ativa</option>
                                <option value="Inativa">Inativa</option>
                            </select>
                        </div>

                        <div class="col-12">

                            <button type="submit"
                                class="btn btn-primary"
                                id="btnSalvarEmpresa">

                                <i class="bi bi-save"></i>
                                Salvar Empresa

                            </button>

                            <button type="button"
                                class="btn btn-outline-secondary"
                                id="btnLimparEmpresa">

                                <i class="bi bi-eraser"></i>
                                Limpar

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

        <!-- LISTAGEM -->

        <div class="card">

            <div class="card-header bg-white fw-bold">
                <i class="bi bi-list-ul text-primary"></i>
                Empresas Cadastradas
            </div>

            <div class="card-body">

                <div class="row mb-3">

                    <div class="col-md-6">
                        <input type="search"
                            id="pesquisaEmpresa"
                            class="form-control"
                            placeholder="Pesquisar empresa, CNPJ ou cidade...">
                    </div>

                    <div class="col-md-3">
                        <select id="filtroStatusEmpresa"
                            class="form-select">
                            <option value="">Todos os status</option>
                            <option value="Ativa">Ativas</option>
                            <option value="Inativa">Inativas</option>
                        </select>
                    </div>

                    <div class="col-md-3">
                        <button class="btn btn-outline-primary w-100"
                            id="btnAtualizarEmpresas">

                            <i class="bi bi-arrow-clockwise"></i>
                            Atualizar

                        </button>
                    </div>

                </div>

                <div class="table-responsive">

                    <table class="table table-hover align-middle">

                        <thead>
                            <tr>
                                <th>Empresa</th>
                                <th>CNPJ</th>
                                <th>Cidade/UF</th>
                                <th>E-mail</th>
                                <th>Telefone</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody id="listaEmpresas">

                            <tr>
                                <td colspan="7" class="text-center">
                                    Carregando empresas...
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    `;

    document.getElementById('formEmpresa')
        .addEventListener('submit', salvarEmpresa);

    document.getElementById('btnLimparEmpresa')
        .addEventListener('click', limparFormulario);

    document.getElementById('btnAtualizarEmpresas')
        .addEventListener('click', listarEmpresas);

    document.getElementById('pesquisaEmpresa')
        .addEventListener('input', filtrarEmpresas);

    document.getElementById('filtroStatusEmpresa')
        .addEventListener('change', filtrarEmpresas);

    configurarMascaras();

    await listarEmpresas();

}

// =====================================================
// MÁSCARAS DE CNPJ E TELEFONE
// =====================================================

function configurarMascaras() {

    const cnpj = document.getElementById('cnpjEmpresa');
    const telefone = document.getElementById('telefoneEmpresa');

    cnpj.addEventListener('input', () => {

        let v = cnpj.value.replace(/\D/g, '').slice(0, 14);

        v = v.replace(/^(\d{2})(\d)/, '$1.$2');
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
        v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
        v = v.replace(/(\d{4})(\d)/, '$1-$2');

        cnpj.value = v;

    });

    telefone.addEventListener('input', () => {

        let v = telefone.value.replace(/\D/g, '').slice(0, 11);

        if (v.length > 10) {

            v = v.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                '($1) $2-$3'
            );

        } else if (v.length > 6) {

            v = v.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                '($1) $2-$3'
            );

        } else if (v.length > 2) {

            v = v.replace(
                /^(\d{2})(\d+)/,
                '($1) $2'
            );

        }

        telefone.value = v;

    });

}

// =====================================================
// SALVAR / CADASTRAR / EDITAR
// =====================================================

async function salvarEmpresa(evento) {

    evento.preventDefault();

    const id = document.getElementById('idEmpresa').value;

    const dados = {

        nome: document.getElementById('nomeEmpresa').value.trim(),
        cnpj: document.getElementById('cnpjEmpresa').value.trim(),
        email: document.getElementById('emailEmpresa').value.trim(),
        telefone: document.getElementById('telefoneEmpresa').value.trim(),
        endereco: document.getElementById('enderecoEmpresa').value.trim(),
        cidade: document.getElementById('cidadeEmpresa').value.trim(),
        estado: document.getElementById('estadoEmpresa').value,
        status: document.getElementById('statusEmpresa').value

    };

    if (!dados.nome) {

        mostrarMensagem('Informe o nome da empresa.', 'warning');

        return;

    }

    const botao = document.getElementById('btnSalvarEmpresa');

    botao.disabled = true;

    try {

        if (id) {

            await API.atualizarEmpresa(id, dados);

            mostrarMensagem(
                'Empresa atualizada com sucesso!',
                'success'
            );

        } else {

            dados.dataCadastro = new Date().toISOString();

            await API.cadastrarEmpresa(dados);

            mostrarMensagem(
                'Empresa cadastrada com sucesso!',
                'success'
            );

        }

        limparFormulario();

        await listarEmpresas();

    } catch (erro) {

        console.error('Erro ao salvar empresa:', erro);

        mostrarMensagem(
            erro.message || 'Erro ao salvar empresa.',
            'danger'
        );

    } finally {

        botao.disabled = false;

    }

}


// =====================================================
// CADASTRAR EMPRESA
// =====================================================

async function cadastrarEmpresa(evento) {

    evento.preventDefault();

    const formulario = document.getElementById('formEmpresa');

    const dados = {
        nome: document.getElementById('nomeEmpresa').value.trim(),
        cnpj: document.getElementById('cnpjEmpresa').value.trim(),
        email: document.getElementById('emailEmpresa').value.trim(),
        telefone: document.getElementById('telefoneEmpresa').value.trim(),
        endereco: document.getElementById('enderecoEmpresa').value.trim(),
        cidade: document.getElementById('cidadeEmpresa').value.trim(),
        estado: document.getElementById('estadoEmpresa').value,
        status: document.getElementById('statusEmpresa').value,
        dataCadastro: new Date().toISOString()
    };

    if (!dados.nome) {
        mostrarMensagem('Informe o nome da empresa.', 'warning');
        return;
    }

    try {

        await API.cadastrarEmpresa(dados);

        mostrarMensagem(
            'Empresa cadastrada com sucesso!',
            'success'
        );

        formulario.reset();

        await listarEmpresas();

    } catch (erro) {

        console.error('Erro ao cadastrar empresa:', erro);

        mostrarMensagem(
            erro.message || 'Não foi possível cadastrar a empresa.',
            'danger'
        );

    }

}


// =====================================================
// LISTAR EMPRESAS
// =====================================================

async function listarEmpresas() {

    const tabela = document.getElementById('listaEmpresas');

    try {

        const empresas = await API.listarEmpresas();

        if (!Array.isArray(empresas)) {
            throw new Error('Resposta inválida da API.');
        }

        if (empresas.length === 0) {

            tabela.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center text-muted">
                        Nenhuma empresa cadastrada.
                    </td>
                </tr>
            `;

            return;
        }

        tabela.innerHTML = empresas.map(empresa => `

            <tr>

                <td>
                    <strong>${escaparHTML(empresa.nome)}</strong>
                </td>

                <td>${escaparHTML(empresa.cnpj || '-')}</td>

                <td>
                    ${escaparHTML(empresa.cidade || '-')}
                    /
                    ${escaparHTML(empresa.estado || '-')}
                </td>

                <td>${escaparHTML(empresa.email || '-')}</td>

                <td>${escaparHTML(empresa.telefone || '-')}</td>

                <td>
                    <span class="badge ${
                        empresa.status === 'Ativa'
                            ? 'bg-success'
                            : 'bg-secondary'
                    }">
                        ${escaparHTML(empresa.status || 'Ativa')}
                    </span>
                </td>

                <td>
                    <button
                        class="btn btn-sm btn-danger"
                        data-excluir="${escaparHTML(empresa.id)}"
                        title="Excluir empresa">

                        <i class="bi bi-trash"></i>

                    </button>
                </td>

            </tr>

        `).join('');

        tabela.querySelectorAll('[data-excluir]')
            .forEach(botao => {

                botao.addEventListener('click', () => {
                    excluirEmpresa(botao.dataset.excluir);
                });

            });

    } catch (erro) {

        console.error('Erro ao listar empresas:', erro);

        tabela.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    Erro ao carregar empresas.
                    Verifique a API.
                </td>
            </tr>
        `;

    }

}


// =====================================================
// EXCLUIR EMPRESA
// =====================================================

async function excluirEmpresa(id) {

    if (!confirm('Deseja realmente excluir esta empresa?')) {
        return;
    }

    try {

        await API.excluirEmpresa(id);

        mostrarMensagem(
            'Empresa excluída com sucesso!',
            'success'
        );

        await listarEmpresas();

    } catch (erro) {

        console.error('Erro ao excluir empresa:', erro);

        mostrarMensagem(
            erro.message || 'Não foi possível excluir a empresa.',
            'danger'
        );

    }

}


// =====================================================
// MENSAGENS DO SISTEMA
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById('mensagemEmpresa');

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

