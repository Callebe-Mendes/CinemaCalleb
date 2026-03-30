/**
 * CineCallebe - Sistema de Controle de Cinema
 * Arquivo de Funções Compartilhadas
 * Versão 1.0
 */

// ==================== INICIALIZAÇÃO ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('CineCallebe iniciado com sucesso!');
    inicializarDados();
});

// ==================== FUNÇÕES DE INICIALIZAÇÃO ====================

/**
 * Inicializa os dados padrão no localStorage se não existirem
 */
function inicializarDados() {
    if (!localStorage.getItem('cinecalebe_filmes')) {
        localStorage.setItem('cinecalebe_filmes', JSON.stringify([]));
    }
    if (!localStorage.getItem('cinecalebe_salas')) {
        localStorage.setItem('cinecalebe_salas', JSON.stringify([]));
    }
    if (!localStorage.getItem('cinecalebe_sessoes')) {
        localStorage.setItem('cinecalebe_sessoes', JSON.stringify([]));
    }
    if (!localStorage.getItem('cinecalebe_ingressos')) {
        localStorage.setItem('cinecalebe_ingressos', JSON.stringify([]));
    }
}

// ==================== FUNÇÕES DE GERENCIAMENTO DE FILMES ====================

/**
 * Adiciona um novo filme ao localStorage
 * @param {Object} filme - Objeto contendo dados do filme
 * @returns {boolean} - true se adicionado com sucesso
 */
function adicionarFilmeAoStorage(filme) {
    try {
        const filmes = JSON.parse(localStorage.getItem('cinecalebe_filmes')) || [];
        filme.id = Date.now();
        filmes.push(filme);
        localStorage.setItem('cinecalebe_filmes', JSON.stringify(filmes));
        return true;
    } catch (erro) {
        console.error('Erro ao adicionar filme:', erro);
        return false;
    }
}

/**
 * Obtém todos os filmes do localStorage
 * @returns {Array} - Array de filmes
 */
function obterFilmes() {
    try {
        return JSON.parse(localStorage.getItem('cinecalebe_filmes')) || [];
    } catch (erro) {
        console.error('Erro ao obter filmes:', erro);
        return [];
    }
}

/**
 * Deleta um filme pelo ID
 * @param {number} id - ID do filme
 * @returns {boolean} - true se deletado com sucesso
 */
function deletarFilmeDoStorage(id) {
    try {
        let filmes = JSON.parse(localStorage.getItem('cinecalebe_filmes')) || [];
        filmes = filmes.filter(f => f.id !== id);
        localStorage.setItem('cinecalebe_filmes', JSON.stringify(filmes));
        return true;
    } catch (erro) {
        console.error('Erro ao deletar filme:', erro);
        return false;
    }
}

// ==================== FUNÇÕES DE GERENCIAMENTO DE SALAS ====================

/**
 * Adiciona uma nova sala ao localStorage
 * @param {Object} sala - Objeto contendo dados da sala
 * @returns {boolean} - true se adicionado com sucesso
 */
function adicionarSalaAoStorage(sala) {
    try {
        const salas = JSON.parse(localStorage.getItem('cinecalebe_salas')) || [];
        sala.id = Date.now();
        salas.push(sala);
        localStorage.setItem('cinecalebe_salas', JSON.stringify(salas));
        return true;
    } catch (erro) {
        console.error('Erro ao adicionar sala:', erro);
        return false;
    }
}

/**
 * Obtém todas as salas do localStorage
 * @returns {Array} - Array de salas
 */
function obterSalas() {
    try {
        return JSON.parse(localStorage.getItem('cinecalebe_salas')) || [];
    } catch (erro) {
        console.error('Erro ao obter salas:', erro);
        return [];
    }
}

/**
 * Deleta uma sala pelo ID
 * @param {number} id - ID da sala
 * @returns {boolean} - true se deletado com sucesso
 */
function deletarSalaDoStorage(id) {
    try {
        let salas = JSON.parse(localStorage.getItem('cinecalebe_salas')) || [];
        salas = salas.filter(s => s.id !== id);
        localStorage.setItem('cinecalebe_salas', JSON.stringify(salas));
        return true;
    } catch (erro) {
        console.error('Erro ao deletar sala:', erro);
        return false;
    }
}

// ==================== FUNÇÕES DE GERENCIAMENTO DE SESSÕES ====================

/**
 * Adiciona uma nova sessão ao localStorage
 * @param {Object} sessao - Objeto contendo dados da sessão
 * @returns {boolean} - true se adicionado com sucesso
 */
function adicionarSessaoAoStorage(sessao) {
    try {
        const sessoes = JSON.parse(localStorage.getItem('cinecalebe_sessoes')) || [];
        sessao.id = Date.now();
        sessoes.push(sessao);
        localStorage.setItem('cinecalebe_sessoes', JSON.stringify(sessoes));
        return true;
    } catch (erro) {
        console.error('Erro ao adicionar sessão:', erro);
        return false;
    }
}

/**
 * Obtém todas as sessões do localStorage
 * @returns {Array} - Array de sessões
 */
function obterSessoes() {
    try {
        return JSON.parse(localStorage.getItem('cinecalebe_sessoes')) || [];
    } catch (erro) {
        console.error('Erro ao obter sessões:', erro);
        return [];
    }
}

/**
 * Deleta uma sessão pelo ID
 * @param {number} id - ID da sessão
 * @returns {boolean} - true se deletado com sucesso
 */
function deletarSessaoDoStorage(id) {
    try {
        let sessoes = JSON.parse(localStorage.getItem('cinecalebe_sessoes')) || [];
        sessoes = sessoes.filter(s => s.id !== id);
        localStorage.setItem('cinecalebe_sessoes', JSON.stringify(sessoes));
        return true;
    } catch (erro) {
        console.error('Erro ao deletar sessão:', erro);
        return false;
    }
}

/**
 * Atualiza uma sessão no localStorage
 * @param {number} id - ID da sessão
 * @param {Object} atualizacoes - Objeto com propriedades a atualizar
 * @returns {boolean} - true se atualizado com sucesso
 */
function atualizarSessaoNoStorage(id, atualizacoes) {
    try {
        let sessoes = JSON.parse(localStorage.getItem('cinecalebe_sessoes')) || [];
        const indice = sessoes.findIndex(s => s.id === id);
        if (indice !== -1) {
            sessoes[indice] = { ...sessoes[indice], ...atualizacoes };
            localStorage.setItem('cinecalebe_sessoes', JSON.stringify(sessoes));
            return true;
        }
        return false;
    } catch (erro) {
        console.error('Erro ao atualizar sessão:', erro);
        return false;
    }
}

// ==================== FUNÇÕES DE GERENCIAMENTO DE INGRESSOS ====================

/**
 * Adiciona uma venda de ingresso ao localStorage
 * @param {Object} ingresso - Objeto contendo dados do ingresso
 * @returns {boolean} - true se adicionado com sucesso
 */
function adicionarIngressoAoStorage(ingresso) {
    try {
        const ingressos = JSON.parse(localStorage.getItem('cinecalebe_ingressos')) || [];
        ingresso.id = Date.now();
        ingressos.push(ingresso);
        localStorage.setItem('cinecalebe_ingressos', JSON.stringify(ingressos));
        return true;
    } catch (erro) {
        console.error('Erro ao adicionar ingresso:', erro);
        return false;
    }
}

/**
 * Obtém todos os ingressos do localStorage
 * @returns {Array} - Array de ingressos
 */
function obterIngressos() {
    try {
        return JSON.parse(localStorage.getItem('cinecalebe_ingressos')) || [];
    } catch (erro) {
        console.error('Erro ao obter ingressos:', erro);
        return [];
    }
}

/**
 * Deleta um ingresso pelo ID
 * @param {number} id - ID do ingresso
 * @returns {boolean} - true se deletado com sucesso
 */
function deletarIngressoDoStorage(id) {
    try {
        let ingressos = JSON.parse(localStorage.getItem('cinecalebe_ingressos')) || [];
        ingressos = ingressos.filter(i => i.id !== id);
        localStorage.setItem('cinecalebe_ingressos', JSON.stringify(ingressos));
        return true;
    } catch (erro) {
        console.error('Erro ao deletar ingresso:', erro);
        return false;
    }
}

// ==================== FUNÇÕES UTILITÁRIAS ====================

/**
 * Formata uma data para o padrão pt-BR
 * @param {string} data - Data em formato ISO
 * @returns {string} - Data formatada
 */
function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR');
}

/**
 * Formata um valor monetário para BRL
 * @param {number} valor - Valor a formatar
 * @returns {string} - Valor formatado
 */
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

/**
 * Obtém algumas estatísticas do sistema
 * @returns {Object} - Objeto com estatísticas
 */
function obterEstatisticas() {
    const filmes = obterFilmes();
    const salas = obterSalas();
    const sessoes = obterSessoes();
    const ingressos = obterIngressos();

    let totalVendas = 0;
    let totalIngressos = 0;

    ingressos.forEach(ing => {
        totalVendas += ing.total;
        totalIngressos += ing.quantidade;
    });

    return {
        totalFilmes: filmes.length,
        totalSalas: salas.length,
        totalSessoes: sessoes.length,
        totalIngressosVendidos: totalIngressos,
        totalVendas: totalVendas,
        ticketMedio: totalIngressos > 0 ? (totalVendas / totalIngressos) : 0
    };
}

/**
 * Valida se um filme possui dados válidos
 * @param {Object} filme - Objeto filme
 * @returns {boolean} - true se válido
 */
function validarFilme(filme) {
    return filme.nome && filme.nome.trim().length > 0 &&
           filme.genero && filme.genero.length > 0 &&
           filme.duracao && filme.duracao > 0 &&
           filme.dataLancamento && filme.classificacao;
}

/**
 * Valida se uma sala possui dados válidos
 * @param {Object} sala - Objeto sala
 * @returns {boolean} - true se válido
 */
function validarSala(sala) {
    return sala.nome && sala.nome.trim().length > 0 &&
           sala.capacidade && sala.capacidade > 0 &&
           sala.localizacao && sala.localizacao.trim().length > 0;
}

/**
 * Valida se uma sessão possui dados válidos
 * @param {Object} sessao - Objeto sessão
 * @returns {boolean} - true se válido
 */
function validarSessao(sessao) {
    return sessao.filmeId && sessao.salaId &&
           sessao.data && sessao.hora &&
           sessao.preco && sessao.preco > 0;
}

/**
 * Limpa todos os dados do sistema
 * @returns {boolean} - true se limpo com sucesso
 */
function limparTodosDados() {
    try {
        localStorage.removeItem('cinecalebe_filmes');
        localStorage.removeItem('cinecalebe_salas');
        localStorage.removeItem('cinecalebe_sessoes');
        localStorage.removeItem('cinecalebe_ingressos');
        inicializarDados();
        return true;
    } catch (erro) {
        console.error('Erro ao limpar dados:', erro);
        return false;
    }
}

/**
 * Exporta dados do sistema para JSON
 * @returns {string} - JSON com todos os dados
 */
function exportarDados() {
    const dados = {
        filmes: obterFilmes(),
        salas: obterSalas(),
        sessoes: obterSessoes(),
        ingressos: obterIngressos(),
        dataExportacao: new Date().toLocaleString('pt-BR')
    };
    return JSON.stringify(dados, null, 2);
}

/**
 * Importa dados do sistema do JSON
 * @param {string} jsonData - JSON com dados
 * @returns {boolean} - true se importado com sucesso
 */
function importarDados(jsonData) {
    try {
        const dados = JSON.parse(jsonData);
        if (dados.filmes) localStorage.setItem('cinecalebe_filmes', JSON.stringify(dados.filmes));
        if (dados.salas) localStorage.setItem('cinecalebe_salas', JSON.stringify(dados.salas));
        if (dados.sessoes) localStorage.setItem('cinecalebe_sessoes', JSON.stringify(dados.sessoes));
        if (dados.ingressos) localStorage.setItem('cinecalebe_ingressos', JSON.stringify(dados.ingressos));
        return true;
    } catch (erro) {
        console.error('Erro ao importar dados:', erro);
        return false;
    }
}

/**
 * Obtém informações detalhadas de uma sessão
 * @param {number} sessaoId - ID da sessão
 * @returns {Object|null} - Objeto sessão ou null
 */
function obterDetalheSessao(sessaoId) {
    const sessoes = obterSessoes();
    return sessoes.find(s => s.id === sessaoId) || null;
}

/**
 * Calcula a ocupação de uma sessão em percentual
 * @param {Object} sessao - Objeto sessão
 * @returns {number} - Percentual de ocupação (0-100)
 */
function calcularOcupacao(sessao) {
    const total = sessao.lugaresDisponiveis + (sessao.lugaresVendidos || 0);
    const vendidos = sessao.lugaresVendidos || 0;
    return total > 0 ? (vendidos / total) * 100 : 0;
}

/**
 * Verifica se há alguma sessão com lugares disponíveis
 * @returns {boolean} - true se houver sessões disponíveis
 */
function temSessoesDisponiveis() {
    const sessoes = obterSessoes();
    return sessoes.some(s => s.lugaresDisponiveis > 0);
}

// ==================== LOGGING ====================

/**
 * Log customizado do sistema
 * @param {string} mensagem - Mensagem a logar
 * @param {string} tipo - Tipo (info, sucesso, erro)
 */
function logSistema(mensagem, tipo = 'info') {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    const prefix = `[CineCallebe ${timestamp}]`;
    
    switch (tipo) {
        case 'sucesso':
            console.log(`%c${prefix} ✓ ${mensagem}`, 'color: #28a745; font-weight: bold;');
            break;
        case 'erro':
            console.error(`%c${prefix} ✗ ${mensagem}`, 'color: #dc3545; font-weight: bold;');
            break;
        case 'aviso':
            console.warn(`%c${prefix} ⚠ ${mensagem}`, 'color: #ffc107; font-weight: bold;');
            break;
        default:
            console.log(`%c${prefix} ℹ ${mensagem}`, 'color: #17a2b8; font-weight: bold;');
    }
}

// Log de inicialização
logSistema('Sistema carregado com sucesso!', 'sucesso');
