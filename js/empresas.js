/* =====================================================
   W3M2ENGENHARIAS
   MÓDULO DE EMPRESAS
===================================================== */

import { API } from './api.js';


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


        <!-- FORMULÁRIO -->

        <div class="card mb-4">

            <div class="card-header bg-white fw-bold">
                <i class="bi bi-plus-circle text-primary"></i>
                Cadastrar Empresa
            </div>

            <div class="card-body">

                <form id="formEmpresa">

                    <div class="row g-3">

                        <div class="col-md-6">

                            <label class="form-label">
                                Nome da Empresa *
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                id="nomeEmpresa"
                                required
                                maxlength="120"
                                placeholder="Nome da empresa">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                CNPJ
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                id="cnpjEmpresa"
                                maxlength="18"
                                placeholder="00.000.000/0000-00">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                E-mail
                            </label>

                            <input
                                type="email"
                                class="form-control"
                                id="emailEmpresa"
                                maxlength="120"
                                placeholder="empresa@email.com">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Telefone
                            </label>

                            <input
                                type="tel"
                                class="form-control"
                                id="telefoneEmpresa"
                                maxlength="15"
                                placeholder="(00) 00000-0000">

                        </div>


                        <div class="col-md-6">

                            <label class="form-label">
                                Endereço
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                id="enderecoEmpresa"
                                maxlength="200"
                                placeholder="Rua, número e complemento">

                        </div>


                        <div class="col-md-4">

                            <label class="form-label">
                                Cidade
                            </label>

                            <input
                                type="text"
                                class="form-control"
                                id="cidadeEmpresa"
                                maxlength="100"
                                placeholder="Cidade">

                        </div>


                        <div class="col-md-2">

                            <label class="form-label">
                                Estado (UF)
                            </label>

                            <select
                                class="form-select"
                                id="estadoEmpresa">

                                <option value="">UF</option>
                                <option value="AC">AC</option>
                                <option value="AL">AL</option>
                                <option value="AP">AP</option>
                                <option value="AM">AM</option>
                                <option value="BA">BA</option>
                                <option value="CE">CE</option>
                                <option value="DF">DF</option>
                                <option value="ES">ES</option>
                                <option value="GO">GO</option>
                                <option value="MA">MA</option>
                                <option value="MT">MT</option>
                                <option value="MS">MS</option>
                                <option value="MG">MG</option>
                                <option value="PA">PA</option>
                                <option value="PB">PB</option>
                                <option value="PR">PR</option>
                                <option value="PE">PE</option>
                                <option value="PI">PI</option>
                                <option value="RJ">RJ</option>
                                <option value="RN">RN</option>
                                <option value="RS">RS</option>
                                <option value="RO">RO</option>
                                <option value="RR">RR</option>
                                <option value="SC">SC</option>
                                <option value="SP">SP</option>
                                <option value="SE">SE</option>
                                <option value="TO">TO</option>

                            </select>

                        </div>


                        <div class="col-md-4">

                            <label class="form-label">
                                Status
                            </label>

                            <select
                                class="form-select"
                                id="statusEmpresa">

                                <option value="Ativa">Ativa</option>
                                <option value="Inativa">Inativa</option>

                            </select>

                        </div>


                        <div class="col-12">

                            <button
                                type="submit"
                                class="btn btn-primary">

                                <i class="bi bi-save"></i>
                                Salvar Empresa

                            </button>

                            <button
                                type="reset"
                                class="btn btn-outline-secondary ms-2">

                                Limpar

                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>


        <!-- MENSAGEM -->

        <div id="mensagemEmpresa"
             class="alert"
             hidden>
        </div>


        <!-- LISTAGEM -->

        <div class="card">

            <div class="card-header bg-white fw-bold">

                <i class="bi bi-list-ul text-primary"></i>
                Empresas Cadastradas

            </div>

            <div class="card-body">

                <div class="table-responsive">

                    <table class="table table-hover">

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
                                <td colspan="7"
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


    document.getElementById('formEmpresa')
        .addEventListener('submit', cadastrarEmpresa);


    // Máscaras dos campos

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

        let valor = cnpj.value.replace(/\D/g, '').slice(0, 14);

        valor = valor.replace(/^(\d{2})(\d)/, '$1.$2');

        valor = valor.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');

        valor = valor.replace(/\.(\d{3})(\d)/, '.$1/$2');

        valor = valor.replace(/(\d{4})(\d)/, '$1-$2');

        cnpj.value = valor;

    });


    telefone.addEventListener('input', () => {

        let valor = telefone.value.replace(/\D/g, '').slice(0, 11);

        if (valor.length > 10) {

            valor = valor.replace(
                /^(\d{2})(\d{5})(\d{4}).*/,
                '($1) $2-$3'
            );

        } else if (valor.length > 6) {

            valor = valor.replace(
                /^(\d{2})(\d{4})(\d{0,4}).*/,
                '($1) $2-$3'
            );

        } else if (valor.length > 2) {

            valor = valor.replace(
                /^(\d{2})(\d+)/,
                '($1) $2'
            );

        }

        telefone.value = valor;

    });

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
                    <td colspan="7"
                        class="text-center text-muted">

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
                <td colspan="7"
                    class="text-center text-danger">

                    Erro ao carregar empresas.
                    Verifique se o JSON Server está funcionando.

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
// MENSAGENS
// =====================================================

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById('mensagemEmpresa');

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
