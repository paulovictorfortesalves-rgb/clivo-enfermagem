"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_ASSISTANT_MESSAGE = void 0;
exports.generateLocalAssistantResponse = generateLocalAssistantResponse;
exports.isGeneratedEvolutionResponse = isGeneratedEvolutionResponse;
exports.buildAirmedysOfflineFallbackResponse = buildAirmedysOfflineFallbackResponse;
const airmedysKnowledge_1 = require("./airmedysKnowledge");
const airmedysIntentRouter_1 = require("./airmedysIntentRouter");
exports.INITIAL_ASSISTANT_MESSAGE = 'Ola, eu sou a Airmedys. Posso ajudar com registros, calculadoras, escalas e recursos do Clivo.';
function generateLocalAssistantResponse(question, history = []) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const intent = (0, airmedysIntentRouter_1.detectAirmedysIntent)(question);
    if (!normalizedQuestion) {
        return buildHelpResponse();
    }
    if (isAmbiguousEvolutionRefusal(normalizedQuestion)) {
        return 'Voce quer que eu gere a evolucao por extenso em texto corrido ou prefere apenas organizar os dados?';
    }
    if (isClearCancel(normalizedQuestion)) {
        return 'Tudo bem. Nao vou gerar agora.';
    }
    if (isEvolutionReviewRequest(normalizedQuestion) ||
        (isShortEvolutionReviewRequest(normalizedQuestion) &&
            hasEvolutionClinicalData(getRecentUserEvolutionContext(history)))) {
        return buildEvolutionReviewResponse(question, history);
    }
    if (shouldGenerateEvolutionNarrative(question, history)) {
        return buildEvolutionNarrative(question, history);
    }
    if (isAnnotationEvolutionQuestion(normalizedQuestion)) {
        return buildAnnotationEvolutionResponse(isDetailedRequest(normalizedQuestion));
    }
    if (isAnnotationDefinitionQuestion(normalizedQuestion)) {
        return buildAnnotationDefinitionResponse();
    }
    switch (intent) {
        case 'saudacao':
            return buildGreetingResponse(normalizedQuestion);
        case 'emergencia':
            return buildEmergencyResponse(normalizedQuestion);
        case 'onde_encontrar_recurso':
            return buildResourceLocationResponse(question);
        case 'gerar_evolucao':
            return buildEvolutionDraftResponse(question);
        case 'gerar_admissao':
            return buildAdmissionDraftResponse(question);
        case 'gerar_alta':
            return buildDischargeDraftResponse(question);
        case 'gerar_anotacao':
            return buildAnnotationDraftResponse(question);
        case 'calcular':
            return buildCalculatorResponse(question);
        case 'escala':
            return buildScaleResponse(question);
        case 'medicamento':
            return buildMedicationResponse(question);
        case 'procedimento':
            return buildProcedureResponse(question);
        case 'protocolo':
            return buildProtocolResponse(question);
        case 'configuracoes':
            return buildSettingsResponse(normalizedQuestion);
        case 'favoritos':
            return buildFavoritesResponse();
        case 'busca':
            return buildSearchResponse();
        case 'ajuda_app':
            return buildHelpResponse(normalizedQuestion);
        case 'perfil_paciente':
            return buildPatientProfileResponse(question);
        case 'desconhecida':
        default:
            return buildFallbackResponse(question);
    }
}
function isGeneratedEvolutionResponse(response) {
    const normalizedResponse = (0, airmedysKnowledge_1.normalizeText)(response);
    const startsLikeEvolution = normalizedResponse.startsWith('paciente') ||
        normalizedResponse.startsWith('rn ') ||
        normalizedResponse.startsWith('puerpera');
    return ((startsLikeEvolution &&
        (normalizedResponse.includes('mantid') ||
            normalizedResponse.includes('permanece') ||
            normalizedResponse.includes('cuidados de enfermagem'))) ||
        normalizedResponse.startsWith('esta compreensivel') ||
        normalizedResponse.startsWith('esta adequada'));
}
function buildAirmedysOfflineFallbackResponse(localResponse) {
    const safeLocalResponse = localResponse?.trim();
    if (!safeLocalResponse || safeLocalResponse.includes('Nao encontrei um recurso exato')) {
        return 'Nao consegui acessar a IA online agora. Posso seguir com os recursos locais do Clivo: Evolucoes, Admissoes, Altas, Anotacoes, Calculadoras e Escalas.';
    }
    return ['Nao consegui acessar a IA online agora, entao vou responder pelo conteudo local.', '', safeLocalResponse].join('\n');
}
function buildGreetingResponse(normalizedQuestion) {
    const greeting = normalizedQuestion.includes('bom dia')
        ? 'Bom dia!'
        : normalizedQuestion.includes('boa tarde')
            ? 'Boa tarde!'
            : normalizedQuestion.includes('boa noite')
                ? 'Boa noite!'
                : 'Ola!';
    return `${greeting} Sou a Airmedys. Posso ajudar com calculos, escalas, registros e caminhos dentro do Clivo.`;
}
function buildHelpResponse(normalizedQuestion = '') {
    if (normalizedQuestion.includes('offline')) {
        return buildSettingsResponse(normalizedQuestion);
    }
    if (normalizedQuestion.includes('airmedys')) {
        return 'A Airmedys e a assistente educacional do Clivo Enfermagem. Ela ajuda a encontrar recursos do app, tirar duvidas rapidas e montar rascunhos de registros quando voce envia os dados.';
    }
    return `${airmedysKnowledge_1.AIRMEDYS_APP_KNOWLEDGE.appName} e um app de consulta rapida para enfermagem, com registros, calculadoras, escalas, medicamentos, procedimentos e protocolos. Quer que eu te mostre onde fica algum recurso?`;
}
function buildResourceLocationResponse(question) {
    const resource = getBestResource(question);
    if (!resource) {
        return buildFallbackResponse(question);
    }
    return buildResourceResponse(resource, question);
}
function buildEvolutionDraftResponse(question) {
    const profile = detectPatientProfile(question);
    if (hasEvolutionClinicalData(question)) {
        return buildEvolutionNarrative(question, []);
    }
    return [
        `Certo. Para montar a evolucao${profile ? ` de ${profile}` : ''}, me envie: estado geral, consciencia/orientacao, sinais vitais, dor, alimentacao, eliminacoes, mobilidade, pele/mucosas, dispositivos e orientacoes realizadas.`,
    ].join('\n');
}
function buildAdmissionDraftResponse(question) {
    const profile = detectPatientProfile(question);
    const resource = profile === 'Idoso'
        ? getResourceByTitle('Admissao do idoso')
        : getBestResource(question, 'admissoes') ?? getResourceByTitle('Modelo de admissao');
    return [
        `Certo. Para montar a admissao${profile ? ` de ${profile}` : ''}, me envie: procedencia, motivo, estado geral, consciencia/orientacao, sinais vitais, dor, alergias, medicamentos, mobilidade, pele, eliminacoes, dispositivos e acompanhante.`,
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildDischargeDraftResponse(question) {
    const profile = detectPatientProfile(question);
    const resource = profile === 'RN'
        ? getResourceByTitle('Alta do RN')
        : getBestResource(question, 'altas') ?? getResourceByTitle('Modelo de evolucao de alta');
    return [
        `Certo. Para montar a alta${profile ? ` de ${profile}` : ''}, me envie: condicao geral, motivo da alta, orientacoes, medicamentos, retorno, cuidados com feridas/dispositivos, sinais de alerta e acompanhante orientado.`,
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildAnnotationDraftResponse(question) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const resource = normalizedQuestion.includes('medic')
        ? getResourceByTitle('Medicacao administrada')
        : getBestResource(question, 'anotacoes') ?? getResourceByTitle('Checklist de anotacao segura');
    if (normalizedQuestion.includes('medic')) {
        return [
            'Para montar a anotacao de medicacao, me envie: horario, medicamento, dose prescrita, via, local se aplicavel, resposta do paciente e qualquer intercorrencia.',
            '',
            'Modelo: As [horario], administrado [medicamento] conforme prescricao, dose [dose], via [via]. Paciente [resposta/queixa].',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return [
        'Para montar a anotacao, me envie: horario, cuidado realizado, dados observados, resposta do paciente, comunicacao a equipe e observacoes.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildCalculatorResponse(question) {
    const resource = getBestResource(question, 'calculadoras') ?? getResourceByTitle('Gotejamento/macrogotas');
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    if (normalizedQuestion.includes('gotejamento') || normalizedQuestion.includes('gota')) {
        return [
            'Para calcular gotejamento, normalmente voce precisa do volume total, tempo de infusao e fator de gotas do equipo. Com esses dados, da para estimar gotas por minuto.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return buildResourceResponse(resource, question);
}
function buildScaleResponse(question) {
    const resource = getBestResource(question, 'escalas') ?? getResourceByTitle('Glasgow');
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    if (normalizedQuestion.includes('braden')) {
        return [
            'A Escala de Braden avalia risco de lesao por pressao por fatores como percepcao sensorial, umidade, atividade, mobilidade, nutricao e friccao/cisalhamento.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    if (normalizedQuestion.includes('glasgow')) {
        return [
            'A Glasgow avalia nivel de consciencia por abertura ocular, resposta verbal e resposta motora. Registre os componentes e o total.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return buildResourceResponse(resource, question);
}
function buildMedicationResponse(question) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const resource = getBestResource(question, 'medicamentos') ?? getResourceByTitle('Consulta medicamentosa educacional');
    if (isDoseQuestion(normalizedQuestion)) {
        return [
            'Dose nao deve ser definida pelo chat. Ela depende da prescricao, indicacao, apresentacao, idade/peso, funcao renal/hepatica e dados clinicos. Confira prescricao, bula e equipe responsavel antes de administrar.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    if (normalizedQuestion.includes('nesina')) {
        return [
            'Nesina Met e uma associacao de alogliptina e metformina usada no tratamento do diabetes mellitus tipo 2. A alogliptina aumenta a acao das incretinas; a metformina reduz a producao hepatica de glicose e melhora a sensibilidade a insulina.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    if (resource && (0, airmedysKnowledge_1.normalizeText)(resource.title) !== 'consulta medicamentosa educacional') {
        return [
            resource.purpose,
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return [
        'Me diga o nome do medicamento que eu resumo finalidade e cuidados principais. Se for dose, preparo ou administracao, preciso que voce confira a prescricao e a rotina do servico.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildProcedureResponse(question) {
    const resource = getBestResource(question, 'procedimentos');
    if (resource) {
        return [
            resource.purpose,
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return [
        'Para procedimento tecnico, vale conferir preparo, identificacao do paciente, materiais, tecnica, resposta do paciente e registro. A execucao deve seguir a rotina do servico.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildProtocolResponse(question) {
    const resource = getBestResource(question, 'protocolos');
    if (resource) {
        return [
            resource.purpose,
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return [
        'Protocolos no Clivo servem como apoio rapido para rotinas, fluxos e sinais de alerta. Em conduta assistencial real, siga o protocolo da instituicao.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildSettingsResponse(normalizedQuestion) {
    if (normalizedQuestion.includes('offline')) {
        return [
            'O app tem conteudos locais/offline para consulta. A IA online depende do Gemini ativo, chave configurada e conexao disponivel.',
            '',
            'No app: Configuracoes > Airmedys/IA.'
        ].join('\n');
    }
    return ['Voce gerencia IA, termos, versao e informacoes do app em Configuracoes.', '', 'No app: Configuracoes.'].join('\n');
}
function buildFavoritesResponse() {
    return ['Favoritos guarda conteudos salvos para acesso rapido.', '', 'No app: Favoritos.'].join('\n');
}
function buildSearchResponse() {
    return ['A busca encontra conteudos, modelos, calculadoras, escalas e recursos locais do app.', '', 'No app: Buscar.'].join('\n');
}
function buildPatientProfileResponse(question) {
    const profile = detectPatientProfile(question);
    const resources = (0, airmedysKnowledge_1.findAirmedysResources)(question, 3);
    if (profile) {
        return [
            `O perfil ${profile} aparece em recursos como evolucoes, admissoes, altas e anotacoes, quando cadastrado. Me diga qual registro voce quer montar.`,
            '',
            formatResourcePaths(resources)
        ].join('\n');
    }
    return 'O app trabalha com perfis como RN, gestante, puerpera, crianca, adulto, idoso e UTI/critico. Me diga o perfil e o tipo de registro.';
}
function buildEmergencyResponse(normalizedQuestion) {
    const resource = getBestResource(normalizedQuestion, 'emergencia/rcp');
    if (resource && (0, airmedysKnowledge_1.normalizeText)(resource.title) !== 'emergencia/rcp') {
        return [
            resource.purpose,
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    const symptom = normalizedQuestion.includes('falta de ar') || normalizedQuestion.includes('dispneia')
        ? 'Falta de ar pode ser sinal de urgencia.'
        : 'Esse quadro pode exigir atendimento imediato.';
    return [
        `${symptom} Se esta acontecendo agora, acione a equipe ou procure servico de urgencia imediatamente, principalmente com dor toracica, cianose, confusao, saturacao baixa ou piora rapida.`,
        '',
        'No app: Emergencia/RCP.'
    ].join('\n');
}
function buildAnnotationDefinitionResponse() {
    const resource = getResourceByTitle('Anotacao x Evolucao') ?? getResourceByTitle('Checklist de anotacao segura');
    return [
        'Anotacao de enfermagem e o registro objetivo e cronologico de um cuidado, observacao, procedimento, resposta do paciente ou intercorrencia.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildAnnotationEvolutionResponse(detailed) {
    const resource = getResourceByTitle('Anotacao x Evolucao');
    if (!detailed) {
        return [
            'Resumo: anotacao registra cuidados e observacoes pontuais. Evolucao envolve analise da condicao do paciente, resposta ao cuidado e planejamento.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    return [
        'Anotacao: registro pontual, objetivo e cronologico do cuidado realizado, achado observado, intercorrencia ou resposta do paciente.',
        'Evolucao: registro analitico, ligado ao Processo de Enfermagem, com avaliacao da resposta do paciente e direcionamento do cuidado.',
        'Na pratica: anotacao descreve o que aconteceu; evolucao interpreta o quadro e organiza os proximos passos.',
        '',
        formatAppPath(resource)
    ].join('\n');
}
function buildFallbackResponse(question) {
    const matches = (0, airmedysKnowledge_1.findAirmedysResources)(question, 2);
    if (matches.length > 0) {
        return ['Encontrei algo relacionado no Clivo. Me diga se quer que eu abra caminho ou explique melhor.', '', formatResourcePaths(matches)].join('\n');
    }
    return `Nao encontrei esse recurso com precisao. Posso ajudar com evolucoes, admissoes, altas, anotacoes, calculadoras, escalas, medicamentos ou procedimentos.`;
}
function buildResourceResponse(resource, question) {
    if (!resource) {
        return buildFallbackResponse(question);
    }
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const title = (0, airmedysKnowledge_1.normalizeText)(resource.title);
    if (title.includes('gotejamento')) {
        return [
            'Gotejamento e o calculo usado para controlar a velocidade de infusao de uma solucao intravenosa em gotas por minuto. Ele considera volume, tempo e fator de gotas do equipo.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    if (title.includes('braden')) {
        return [
            'A Escala de Braden ajuda a estimar risco de lesao por pressao a partir de mobilidade, umidade, nutricao, percepcao sensorial e friccao/cisalhamento.',
            '',
            formatAppPath(resource)
        ].join('\n');
    }
    if (normalizedQuestion.startsWith('onde')) {
        return [`Fica nesta area do app.`, '', formatAppPath(resource)].join('\n');
    }
    return [`${resource.purpose}`, '', formatAppPath(resource)].join('\n');
}
function formatAppPath(resource) {
    return resource ? `No app: ${resource.path}.` : '';
}
function formatResourcePaths(resources) {
    if (resources.length === 0) {
        return '';
    }
    return resources.map((resource) => `No app: ${resource.path}.`).join('\n');
}
function getBestResource(question, areaName) {
    const resources = (0, airmedysKnowledge_1.findAirmedysResources)(question, 8);
    if (!areaName) {
        return resources[0];
    }
    return resources.find((resource) => (0, airmedysKnowledge_1.normalizeText)(resource.areaName) === areaName);
}
function getResourceByTitle(title) {
    const normalizedTitle = (0, airmedysKnowledge_1.normalizeText)(title);
    for (const area of airmedysKnowledge_1.AIRMEDYS_APP_KNOWLEDGE.areas) {
        const resource = area.resources?.find((item) => (0, airmedysKnowledge_1.normalizeText)(item.title) === normalizedTitle);
        if (resource) {
            return {
                ...resource,
                areaName: area.name,
                score: 1
            };
        }
    }
    return undefined;
}
function detectPatientProfile(question) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    if (includesAny(normalizedQuestion, ['rn', 'recem nascido', 'recem-nascido', 'neonato'])) {
        return 'RN';
    }
    if (includesAny(normalizedQuestion, ['gestante', 'gravida'])) {
        return 'Gestante';
    }
    if (includesAny(normalizedQuestion, ['puerpera', 'puerperio', 'pos parto', 'pos-parto'])) {
        return 'Puerpera';
    }
    if (includesAny(normalizedQuestion, ['crianca', 'pediatrico', 'pediatrica'])) {
        return 'Crianca';
    }
    if (includesAny(normalizedQuestion, ['idoso', 'geriatria'])) {
        return 'Idoso';
    }
    if (includesAny(normalizedQuestion, ['uti', 'critico', 'paciente critico'])) {
        return 'UTI/critico';
    }
    if (normalizedQuestion.includes('adulto')) {
        return 'Adulto';
    }
    return '';
}
function isDetailedRequest(value) {
    return includesAny(value, [
        'explique',
        'detalhe',
        'me ensine',
        'fundamente',
        'quero entender',
        'completo',
        'com base tecnica',
        'com fundamentacao',
        'passo a passo',
        'crie',
        'gere',
        'monte',
        'modelo',
        'checklist'
    ]);
}
function isDoseQuestion(value) {
    return includesAny(value, ['qual dose', 'dose de', 'dosagem', 'posologia', 'quanto dar', 'quantos mg']);
}
function isAnnotationDefinitionQuestion(value) {
    return includesAny(value, ['o que e anotacao de enfermagem', 'o que e anotacao', 'defina anotacao', 'conceito de anotacao']);
}
function isAnnotationEvolutionQuestion(value) {
    return includesAny(value, ['anotacao x evolucao', 'anotacao e evolucao', 'diferenca entre anotacao', 'anotacao versus evolucao']);
}
function shouldGenerateEvolutionNarrative(question, history) {
    if (!hasEvolutionClinicalData(question)) {
        return false;
    }
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    if (includesAny(normalizedQuestion, ['evolucao', 'evoluir', 'evolucao de'])) {
        return true;
    }
    return getRecentEvolutionContext(history);
}
function buildEvolutionNarrative(question, history) {
    const data = parseEvolutionData(question, history);
    const sentences = [];
    const introParts = [];
    if (data.profile === 'RN') {
        introParts.push('RN');
    }
    else if (data.profile === 'Puerpera') {
        introParts.push('Puerpera');
    }
    else {
        introParts.push(`Paciente${data.profile ? ` ${data.profile.toLowerCase()}` : ''}`);
    }
    if (data.age) {
        introParts.push(`${data.age} anos`);
    }
    if (data.mobility) {
        introParts.push(data.mobility);
    }
    if (data.consciousness) {
        introParts.push(data.consciousness);
    }
    if (data.generalState) {
        introParts.push(data.generalState);
    }
    const vitalSigns = formatVitalSigns(data);
    if (vitalSigns) {
        introParts.push(`apresentando ${vitalSigns}`);
    }
    sentences.push(`${introParts.join(', ')}.`);
    if (data.respiratory) {
        sentences.push(data.respiratory);
    }
    if (data.diet || data.eliminations) {
        const dietAndEliminations = [data.diet, data.eliminations].filter(Boolean).join(', ');
        sentences.push(`${capitalizeFirst(dietAndEliminations)}.`);
    }
    if (data.skin || data.pain) {
        const skinAndPain = [data.skin, data.pain].filter(Boolean).join(', ');
        sentences.push(`${capitalizeFirst(skinAndPain)}.`);
    }
    if (data.devices && !(0, airmedysKnowledge_1.normalizeText)(data.diet ?? '').includes((0, airmedysKnowledge_1.normalizeText)(data.devices).replace('.', ''))) {
        sentences.push(data.devices);
    }
    sentences.push('Permanece em observacao e cuidados de enfermagem.');
    return sentences.join(' ');
}
function parseEvolutionData(question, history) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const recentContext = getRecentUserEvolutionContext(history);
    const profile = detectPatientProfile(question) || detectPatientProfile(recentContext);
    const age = question.match(/\b(\d{1,3})\s*anos?\b/i)?.[1];
    const pa = question.match(/\bpa\s*[:=]?\s*(\d{2,3}\s*[\/x]\s*\d{2,3})/i)?.[1]?.replace(/\s+/g, '');
    const fc = question.match(/\bfc\s*[:=]?\s*(\d{2,3})/i)?.[1];
    const fr = question.match(/\bfr\s*[:=]?\s*(\d{1,3})/i)?.[1];
    const frAdequate = includesAny(normalizedQuestion, [
        'fr adequada',
        'frequencia respiratoria adequada',
        'respiracao adequada'
    ]);
    const spo2 = question.match(/\bspo2\s*[:=]?\s*(\d{2,3})/i)?.[1] ?? question.match(/\bsaturacao\s*[:=]?\s*(\d{2,3})/i)?.[1];
    const temperature = question.match(/\btemperatura\s*[:=]?\s*(\d{2}(?:[,.]\d)?)/i)?.[1]?.replace('.', ',') ??
        question.match(/\btax\s*[:=]?\s*(\d{2}(?:[,.]\d)?)/i)?.[1]?.replace('.', ',');
    const pain = question.match(/\bdor\s*[:=]?\s*(\d{1,2})\b/i)?.[1];
    return {
        age,
        consciousness: getConsciousness(normalizedQuestion),
        devices: getDevices(normalizedQuestion),
        diet: getDiet(normalizedQuestion),
        eliminations: getEliminations(normalizedQuestion),
        fc,
        fr,
        frAdequate,
        generalState: getGeneralState(normalizedQuestion),
        mobility: getMobility(normalizedQuestion),
        pa,
        pain: formatPain(pain, normalizedQuestion),
        profile,
        respiratory: getRespiratory(normalizedQuestion),
        skin: getSkin(normalizedQuestion),
        spo2,
        temperature
    };
}
function formatVitalSigns(data) {
    const values = [];
    if (data.pa) {
        values.push(`PA ${data.pa} mmHg`);
    }
    if (data.fc) {
        values.push(`FC ${data.fc} bpm`);
    }
    if (data.fr) {
        values.push(`FR ${data.fr} irpm`);
    }
    else if (data.frAdequate) {
        values.push('frequencia respiratoria dentro do padrao observado');
    }
    if (data.temperature) {
        values.push(`temperatura axilar ${data.temperature}°C`);
    }
    if (data.spo2) {
        values.push(`SpO2 ${data.spo2}%`);
    }
    return joinClinicalList(values);
}
function getMobility(value) {
    if (value.includes('cadeirante')) {
        return 'cadeirante';
    }
    if (value.includes('acamado')) {
        return 'acamado';
    }
    if (value.includes('deambulando sem auxilio')) {
        return 'deambulando sem auxilio';
    }
    if (value.includes('deambulando')) {
        return 'deambulando';
    }
    return '';
}
function getConsciousness(value) {
    if (value.includes('consciente') && value.includes('orientado')) {
        return 'consciente e orientado em tempo e espaco';
    }
    if (value.includes('consciente')) {
        return 'consciente';
    }
    return '';
}
function getGeneralState(value) {
    if (value.includes('bom estado geral') || value.includes('beg')) {
        return 'em bom estado geral';
    }
    if (value.includes('regular estado geral') || value.includes('reg')) {
        return 'em regular estado geral';
    }
    return '';
}
function getRespiratory(value) {
    if (value.includes('ar ambiente')) {
        return value.includes('sem queixa respiratoria') || value.includes('sem queixas respiratorias')
            ? 'Encontra-se em ar ambiente, sem queixas respiratorias informadas.'
            : 'Encontra-se em ar ambiente.';
    }
    if (includesAny(value, ['fr adequada', 'frequencia respiratoria adequada', 'respiracao adequada'])) {
        return 'Sem sinais de desconforto respiratorio informados.';
    }
    return '';
}
function getDiet(value) {
    if (value.includes('sng')) {
        return value.includes('boa aceitacao')
            ? 'em uso de SNG, com boa aceitacao da dieta'
            : 'em uso de SNG';
    }
    if (value.includes('sne')) {
        return value.includes('boa aceitacao')
            ? 'em uso de SNE, com boa aceitacao da dieta'
            : 'em uso de SNE';
    }
    if (value.includes('dieta oral')) {
        return value.includes('boa aceitacao')
            ? 'aceitando dieta oral com boa aceitacao'
            : 'aceitando dieta oral';
    }
    return '';
}
function getEliminations(value) {
    if (includesAny(value, ['eliminacao presente', 'eliminacoes presentes', 'diurese presente', 'evacuacao presente'])) {
        return 'eliminacoes presentes e sem alteracoes informadas';
    }
    return '';
}
function getSkin(value) {
    const hasIntactSkin = value.includes('pele integra');
    const hasSacralLesion = value.includes('lesao sacral') || value.includes('regiao sacral');
    if (hasIntactSkin && hasSacralLesion) {
        return 'pele integra, exceto presenca de lesao em regiao sacral';
    }
    if (hasSacralLesion) {
        return 'apresenta lesao em regiao sacral';
    }
    if (hasIntactSkin) {
        return 'pele integra';
    }
    return '';
}
function getDevices(value) {
    if (value.includes('sng')) {
        return 'Em uso de SNG.';
    }
    if (value.includes('sne')) {
        return 'Em uso de SNE.';
    }
    return '';
}
function hasEvolutionClinicalData(question) {
    const normalizedQuestion = (0, airmedysKnowledge_1.normalizeText)(question);
    const clinicalTerms = [
        'pa ',
        'fc ',
        'fr ',
        'frequencia respiratoria',
        'temperatura',
        'tax',
        'spo2',
        'saturacao',
        'dor',
        'lesao',
        'sng',
        'sne',
        'eliminacao',
        'eliminacoes',
        'pele',
        'cadeirante',
        'acamado'
    ];
    return clinicalTerms.filter((term) => normalizedQuestion.includes(term)).length >= 2;
}
function buildEvolutionReviewResponse(question, history) {
    const reviewSource = hasEvolutionClinicalData(question) ? question : getRecentUserEvolutionContext(history);
    if (hasEvolutionClinicalData(reviewSource)) {
        const improvedEvolution = buildEvolutionNarrative(reviewSource, history);
        return `Esta compreensivel, mas pode ficar mais parecida com registro de prontuario em texto corrido. Eu ajustaria para: ${improvedEvolution}`;
    }
    return 'Esta pergunta faz sentido, mas preciso ver o texto da evolucao ou os dados do paciente para avaliar e sugerir uma versao por extenso.';
}
function isEvolutionReviewRequest(value) {
    return (includesAny(value, [
        'esta correta',
        'esta certo',
        'ta correta',
        'ta certo',
        'ficou boa',
        'pode melhorar',
        'corrija essa evolucao',
        'isso esta certo'
    ]) && value.includes('evolucao'));
}
function isShortEvolutionReviewRequest(value) {
    return includesAny(value, ['esta correta', 'esta certo', 'ta correta', 'ta certo', 'ficou boa']);
}
function formatPain(painValue, value) {
    if (!painValue) {
        return '';
    }
    const painScore = Number(painValue);
    const intensity = painScore >= 8 ? 'intensa' : painScore >= 4 ? 'moderada' : 'leve';
    const location = getPainLocation(value);
    if (location) {
        return `referindo dor ${intensity} em ${location}, intensidade ${painValue}/10 em escala numerica`;
    }
    return `refere dor ${intensity}, intensidade ${painValue}/10 em escala numerica, sem demais queixas relatadas`;
}
function getPainLocation(value) {
    if (value.includes('regiao sacral') || value.includes('lesao sacral') || value.includes('sacral')) {
        return 'regiao sacral';
    }
    if (value.includes('abdominal') || value.includes('abdome')) {
        return 'regiao abdominal';
    }
    return '';
}
function joinClinicalList(values) {
    if (values.length <= 1) {
        return values[0] ?? '';
    }
    if (values.length === 2) {
        return `${values[0]} e ${values[1]}`;
    }
    return `${values.slice(0, -1).join(', ')} e ${values[values.length - 1]}`;
}
function getRecentEvolutionContext(history) {
    return history
        .slice(-4)
        .some((message) => message.role === 'assistant'
        ? (0, airmedysKnowledge_1.normalizeText)(message.text).includes('para montar a evolucao')
        : includesAny((0, airmedysKnowledge_1.normalizeText)(message.text), ['faca evolucao', 'fazer evolucao', 'evolucao de']));
}
function getRecentUserEvolutionContext(history) {
    return history
        .slice(-6)
        .filter((message) => message.role === 'user')
        .map((message) => message.text)
        .join(' ');
}
function isAmbiguousEvolutionRefusal(value) {
    return includesAny(value, ['nao faca evolucao', 'nao faca a evolucao', 'isso nao e uma evolucao']);
}
function isClearCancel(value) {
    return includesAny(value, ['cancela', 'pare', 'nao quero mais', 'nao gere', 'nao faca nada', 'encerra']);
}
function capitalizeFirst(value) {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}
function includesAny(value, terms) {
    return terms.some((term) => value.includes((0, airmedysKnowledge_1.normalizeText)(term)));
}
