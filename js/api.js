
/* =====================================================
   W3M2ENGENHARIAS
   API CENTRAL
   CRUD COMPLETO
===================================================== */

// =====================================================
// CONFIGURAÇÃO
// =====================================================

// =====================================================
// CONFIGURAÇÃO DA API
// =====================================================

// =====================================================
// CONFIGURAÇÃO DA API
// =====================================================

const API_URL = 'http://localhost:3000';
// =====================================================

async function requisicao(endpoint, metodo = 'GET', dados = null) {

    if (
        !API_URL ||
        API_URL === 'SUA_URL_REAL_DA_API'
    ) {
        throw new Error(
            'Configure a URL do servidor da API.'
        );
    }

    const opcoes = {
        method: metodo,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    };

    if (dados !== null) {
        opcoes.body = JSON.stringify(dados);
    }

    let resposta;

    try {

        resposta = await fetch(
            `${API_URL.replace(/\/+$/, '')}/${endpoint}`,
            opcoes
        );

    } catch (erro) {

        throw new Error(
            'Não foi possível conectar ao servidor da API.'
        );

    }

    if (!resposta.ok) {

        throw new Error(
            `Erro HTTP ${resposta.status}: ${resposta.statusText}`
        );

    }

    if (resposta.status === 204) {
        return null;
    }

    const texto = await resposta.text();

    if (!texto) {
        return null;
    }

    try {

        return JSON.parse(texto);

    } catch {

        throw new Error(
            'O servidor retornou uma resposta inválida.'
        );

    }

}

// =====================================================
// GERADOR DE CRUD
// =====================================================

function criarCRUD(endpoint) {

    return {

        listar() {
            return requisicao(endpoint);
        },

        buscar(id) {
            return requisicao(
                `${endpoint}/${encodeURIComponent(id)}`
            );
        },

        cadastrar(dados) {
            return requisicao(endpoint, 'POST', dados);
        },

        atualizar(id, dados) {
            return requisicao(
                `${endpoint}/${encodeURIComponent(id)}`,
                'PUT',
                dados
            );
        },

        excluir(id) {
            return requisicao(
                `${endpoint}/${encodeURIComponent(id)}`,
                'DELETE'
            );
        }

    };

}

// =====================================================
// MÓDULOS
// =====================================================

const empresas = criarCRUD('empresas');

const empreendimentos = criarCRUD('empreendimentos');

const imoveis = criarCRUD('imoveis');

const equipes = criarCRUD('equipes');

const tecnicos = criarCRUD('tecnicos');

const servicos = criarCRUD('servicos');

// =====================================================
// API PÚBLICA
// =====================================================

export const API = {

    // EMPRESAS

    listarEmpresas: () => empresas.listar(),
    buscarEmpresa: id => empresas.buscar(id),
    cadastrarEmpresa: dados => empresas.cadastrar(dados),
    atualizarEmpresa: (id, dados) => empresas.atualizar(id, dados),
    excluirEmpresa: id => empresas.excluir(id),

    // EMPREENDIMENTOS

    listarEmpreendimentos: () => empreendimentos.listar(),
    buscarEmpreendimento: id => empreendimentos.buscar(id),
    cadastrarEmpreendimento: dados => empreendimentos.cadastrar(dados),
    atualizarEmpreendimento: (id, dados) => empreendimentos.atualizar(id, dados),
    excluirEmpreendimento: id => empreendimentos.excluir(id),

    // IMÓVEIS

    listarImoveis: () => imoveis.listar(),
    buscarImovel: id => imoveis.buscar(id),
    cadastrarImovel: dados => imoveis.cadastrar(dados),
    atualizarImovel: (id, dados) => imoveis.atualizar(id, dados),
    excluirImovel: id => imoveis.excluir(id),

    // EQUIPES

    listarEquipes: () => equipes.listar(),
    buscarEquipe: id => equipes.buscar(id),
    cadastrarEquipe: dados => equipes.cadastrar(dados),
    atualizarEquipe: (id, dados) => equipes.atualizar(id, dados),
    excluirEquipe: id => equipes.excluir(id),

    // TÉCNICOS

    listarTecnicos: () => tecnicos.listar(),
    buscarTecnico: id => tecnicos.buscar(id),
    cadastrarTecnico: dados => tecnicos.cadastrar(dados),
    atualizarTecnico: (id, dados) => tecnicos.atualizar(id, dados),
    excluirTecnico: id => tecnicos.excluir(id),

    // SERVIÇOS

    listarServicos: () => servicos.listar(),
    buscarServico: id => servicos.buscar(id),
    cadastrarServico: dados => servicos.cadastrar(dados),
    atualizarServico: (id, dados) => servicos.atualizar(id, dados),
    excluirServico: id => servicos.excluir(id)

};
