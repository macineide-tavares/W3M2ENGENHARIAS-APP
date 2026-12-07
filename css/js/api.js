

/* =====================================================
   W3M2ENGENHARIAS
   API CENTRAL - JSON SERVER
===================================================== */

// Endereço da API
const API_URL = 'http://localhost:3001';


// =====================================================
// REQUISIÇÃO CENTRAL
// =====================================================

async function requisicao(endpoint, metodo = 'GET', dados = null) {

    const configuracao = {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (dados !== null) {
        configuracao.body = JSON.stringify(dados);
    }

    try {

        const resposta = await fetch(
            `${API_URL}/${endpoint}`,
            configuracao
        );

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        if (metodo === 'DELETE') {
            return true;
        }

        return await resposta.json();

    } catch (erro) {

        console.error('Erro na API:', erro);

        throw new Error(
            'Não foi possível comunicar com o banco de dados.'
        );

    }

}


// =====================================================
// FUNÇÕES CRUD
// =====================================================

async function listar(endpoint) {
    return requisicao(endpoint);
}

async function buscarPorId(endpoint, id) {
    return requisicao(`${endpoint}/${encodeURIComponent(id)}`);
}

async function cadastrar(endpoint, dados) {
    return requisicao(endpoint, 'POST', dados);
}

async function atualizar(endpoint, id, dados) {
    return requisicao(
        `${endpoint}/${encodeURIComponent(id)}`,
        'PATCH',
        dados
    );
}

async function excluir(endpoint, id) {
    return requisicao(
        `${endpoint}/${encodeURIComponent(id)}`,
        'DELETE'
    );
}


// =====================================================
// API DO SISTEMA
// =====================================================

export const API = {

    // CRUD genérico

    listar,
    buscarPorId,
    cadastrar,
    atualizar,
    excluir,

    // EMPRESAS

    listarEmpresas: () => listar('empresas'),

    cadastrarEmpresa: dados =>
        cadastrar('empresas', dados),

    excluirEmpresa: id =>
        excluir('empresas', id),

    atualizarEmpresa: (id, dados) =>
        atualizar('empresas', id, dados),


    // EMPREENDIMENTOS

    listarEmpreendimentos: () =>
        listar('empreendimentos'),

    cadastrarEmpreendimento: dados =>
        cadastrar('empreendimentos', dados),

    excluirEmpreendimento: id =>
        excluir('empreendimentos', id),

    atualizarEmpreendimento: (id, dados) =>
        atualizar('empreendimentos', id, dados),


    // IMÓVEIS

    listarImoveis: () =>
        listar('imoveis'),

    cadastrarImovel: dados =>
        cadastrar('imoveis', dados),

    excluirImovel: id =>
        excluir('imoveis', id),


    // EQUIPES

    listarEquipes: () =>
        listar('equipes'),

    cadastrarEquipe: dados =>
        cadastrar('equipes', dados),

    excluirEquipe: id =>
        excluir('equipes', id),


    // TÉCNICOS

    listarTecnicos: () =>
        listar('tecnicos'),

    cadastrarTecnico: dados =>
        cadastrar('tecnicos', dados),

    excluirTecnico: id =>
        excluir('tecnicos', id),


    // SERVIÇOS E VISTORIAS

    listarServicos: () =>
        listar('servicos'),

    cadastrarServico: dados =>
        cadastrar('servicos', dados),

    atualizarServico: (id, dados) =>
        atualizar('servicos', id, dados),

    excluirServico: id =>
        excluir('servicos', id)

};
