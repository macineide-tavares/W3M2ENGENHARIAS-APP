
/* =====================================================
   W3M2ENGENHARIAS
   API CENTRAL
   CRUD - EMPRESAS, EMPREENDIMENTOS,
   IMOVEIS, EQUIPES, TECNICOS E SERVICOS
===================================================== */

// =====================================================
// CONFIGURAÇÃO
// =====================================================

// Substitua pela URL do seu servidor JSON quando
// ele estiver hospedado.
//
// Exemplo: https://seu-servidor.com/api

const API_URL = 'COLOQUE_AQUI_A_URL_DA_API';

// =====================================================
// FUNÇÃO CENTRAL DE REQUISIÇÕES
// =====================================================

async function requisicao(endpoint, metodo = 'GET', dados = null) {

    if (
        !API_URL ||
        API_URL === 'COLOQUE_AQUI_A_URL_DA_API'
    ) {

        throw new Error(
            'API não configurada. Informe a URL do servidor.'
        );

    }

    const opcoes = {

        method: metodo,

        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }

    };

    if (dados !== null) {

        opcoes.body = JSON.stringify(dados);

    }

    const resposta = await fetch(
        `${API_URL.replace(/\/$/, '')}/${endpoint}`,
        opcoes
    );

    if (!resposta.ok) {

        throw new Error(
            `Erro na API: ${resposta.status} - ${resposta.statusText}`
        );

    }

    if (resposta.status === 204) {
        return null;
    }

    return resposta.json();

}

// =====================================================
// FUNÇÕES CRUD
// =====================================================

function criarCRUD(endpoint) {

    return {

        listar() {
            return requisicao(endpoint);
        },

        buscar(id) {
            return requisicao(`${endpoint}/${encodeURIComponent(id)}`);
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
// MÓDULOS DA API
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
