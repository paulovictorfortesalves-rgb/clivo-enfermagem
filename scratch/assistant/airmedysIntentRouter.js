"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectAirmedysIntent = detectAirmedysIntent;
const airmedysKnowledge_1 = require("./airmedysKnowledge");
const intentTerms = {
    ajuda_app: ['como funciona o app', 'o que e airmedys', 'o que voce faz', 'ajuda', 'clivo'],
    busca: ['buscar', 'busca', 'pesquisar', 'pesquisa'],
    calcular: [
        'calcular',
        'calculo',
        'calculadora',
        'gotejamento',
        'microgotas',
        'macrogotas',
        'imc',
        'pam',
        'parkland',
        'balanco hidrico',
        'shock index'
    ],
    configuracoes: ['configuracoes', 'configuracao', 'configurar', 'offline', 'termos', 'ia', 'gemini'],
    emergencia: [
        'emergencia',
        'urgencia',
        'rcp',
        'parada',
        'convulsao',
        'dispneia',
        'falta de ar',
        'dor toracica',
        'sangramento intenso',
        'choque',
        'inconsciente',
        'rebaixamento',
        'cianose'
    ],
    escala: ['escala', 'glasgow', 'braden', 'morse', 'apgar', 'rass'],
    favoritos: ['favoritos', 'salvar', 'salvos'],
    gerar_admissao: [
        'gerar admissao',
        'fazer admissao',
        'montar admissao',
        'admissao de',
        'admissao do',
        'admissao da'
    ],
    gerar_alta: ['gerar alta', 'fazer alta', 'montar alta', 'alta de', 'alta do', 'alta da'],
    gerar_anotacao: [
        'gerar anotacao',
        'fazer anotacao',
        'montar anotacao',
        'anotacao de',
        'registro de'
    ],
    gerar_evolucao: [
        'gerar evolucao',
        'faca evolucao',
        'fazer evolucao',
        'montar evolucao',
        'evolucao de',
        'evoluir'
    ],
    medicamento: [
        'medicamento',
        'medicacao',
        'remedio',
        'dose',
        'qual dose',
        'posologia',
        'diluicao',
        'diluir',
        'nesina',
        'nesina met',
        'metformina',
        'alogliptina',
        'serve para que'
    ],
    onde_encontrar_recurso: ['onde fica', 'onde encontro', 'onde vejo', 'qual aba', 'caminho', 'tem no app'],
    perfil_paciente: ['rn', 'recem nascido', 'gestante', 'puerpera', 'crianca', 'adulto', 'idoso', 'uti', 'critico'],
    procedimento: ['procedimento', 'intramuscular', 'curativo', 'sonda', 'puncao'],
    protocolo: ['protocolo', 'conduta', 'fluxo', 'rotina'],
    saudacao: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite']
};
function detectAirmedysIntent(question) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    if (!normalizedQuestion) {
        return 'desconhecida';
    }
    if (intentTerms.saudacao.some((term) => normalizedQuestion === (0, airmedysKnowledge_1.normalizeText)(term)) ||
        /^(oi|ola|bom dia|boa tarde|boa noite)[!. ]*$/.test(normalizedQuestion)) {
        return 'saudacao';
    }
    const priority = [
        'emergencia',
        'onde_encontrar_recurso',
        'gerar_evolucao',
        'gerar_admissao',
        'gerar_alta',
        'gerar_anotacao',
        'calcular',
        'escala',
        'medicamento',
        'procedimento',
        'protocolo',
        'configuracoes',
        'favoritos',
        'busca',
        'ajuda_app',
        'perfil_paciente'
    ];
    for (const intent of priority) {
        if (intentTerms[intent].some((term) => normalizedQuestion.includes((0, airmedysKnowledge_1.normalizeText)(term)))) {
            return intent;
        }
    }
    // Busca semântica local como fallback
    const matched = (0, airmedysKnowledge_1.findAirmedysResources)(question, 1);
    if (matched.length > 0 && matched[0].score >= 1) {
        const area = (0, airmedysKnowledge_1.normalizeText)(matched[0].areaName);
        if (area === 'medicamentos') {
            return 'medicamento';
        }
        if (area === 'emergencia/rcp') {
            return 'emergencia';
        }
        if (area === 'configuracoes') {
            return 'configuracoes';
        }
        if (area.includes('calculadora')) {
            return 'calcular';
        }
        if (area.includes('escala')) {
            return 'escala';
        }
        if (area === 'protocolos') {
            return 'protocolo';
        }
        if (area === 'evolucoes') {
            return 'gerar_evolucao';
        }
        if (area === 'admissoes') {
            return 'gerar_admissao';
        }
        if (area === 'altas') {
            return 'gerar_alta';
        }
        if (area === 'anotacoes') {
            return 'gerar_anotacao';
        }
    }
    return 'desconhecida';
}
