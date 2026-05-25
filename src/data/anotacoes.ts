import { ClinicalItem } from '../types/content';

const categoryId = 'anotacoes';

type AnnotationSeedInput = {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  patientProfile?: string | null;
  tags: string;
  featured?: boolean;
};

function annotationItem({
  content,
  featured = false,
  id,
  patientProfile = null,
  subtitle,
  tags,
  title
}: AnnotationSeedInput): ClinicalItem {
  return {
    category_id: categoryId,
    content: content.trim(),
    id,
    is_featured: featured ? 1 : 0,
    patient_profile: patientProfile,
    subtitle,
    tags,
    title,
    type: 'anotacao'
  };
}

export const anotacaoChecklistItems = [
  'Data e horário do evento/cuidado',
  'Identificação do cuidado realizado',
  'Condição observada',
  'Local anatômico, quando aplicável',
  'Dados objetivos',
  'Sinais e sintomas relatados',
  'Procedimento realizado',
  'Resposta do paciente',
  'Intercorrências',
  'Comunicação à equipe',
  'Orientação ao paciente/familiar',
  'Ausência de julgamento pessoal',
  'Ausência de rasuras',
  'Linguagem técnica e clara',
  'Registro conforme rotina institucional'
];

export const anotacaoGeneratorTypes = [
  'Sinais vitais',
  'Medicação',
  'Procedimento',
  'Intercorrência',
  'Eliminações',
  'Curativo',
  'Dispositivo/acesso',
  'Orientação',
  'Passagem de plantão',
  'Perfil de paciente'
];

export const anotacaoGeneratorFields = [
  {
    key: 'time',
    label: 'Horário',
    placeholder: 'Ex.: 08:30'
  },
  {
    key: 'situation',
    label: 'Situação/cuidado',
    placeholder: 'Ex.: verificação de sinais vitais, medicação, curativo'
  },
  {
    key: 'observedData',
    label: 'Dados observados',
    placeholder: 'Ex.: PA 120x80 mmHg, pele íntegra, dor 3/10'
  },
  {
    key: 'procedure',
    label: 'Procedimento/conduta realizada',
    placeholder: 'Ex.: realizado curativo, administrado medicamento conforme prescrição'
  },
  {
    key: 'response',
    label: 'Resposta do paciente',
    placeholder: 'Ex.: tolerou procedimento, refere melhora, sem queixas'
  },
  {
    key: 'communication',
    label: 'Comunicação à equipe',
    placeholder: 'Ex.: enfermeiro comunicado às 09:10, sem comunicação necessária'
  },
  {
    key: 'notes',
    label: 'Observações',
    placeholder: 'Ex.: mantido em observação, família orientada'
  }
];

export const commonAnnotationErrors = [
  {
    better: 'Às 08:00, paciente consciente, orientado, afebril, PA 118x76 mmHg, FC 82 bpm, nega dor no momento.',
    error: 'Registrar termos vagos como "bem", "normal" ou "sem alteração" sem contexto.',
    why: 'Termos isolados não mostram quais dados foram avaliados.'
  },
  {
    better: 'Às 10:20, paciente apresentou náusea e episódio de vômito. Enfermeiro comunicado às 10:25.',
    error: 'Omitir horário do evento ou cuidado.',
    why: 'A sequência cronológica é parte da segurança e da continuidade assistencial.'
  },
  {
    better: 'Paciente refere dor 6/10 em região abdominal. Comunicado enfermeiro responsável.',
    error: 'Registrar opinião pessoal.',
    why: 'O registro deve descrever dados observados ou relatados, sem julgamento.'
  },
  {
    better: 'Intercorrência descrita, sinais vitais registrados, equipe comunicada e resposta acompanhada.',
    error: 'Omitir intercorrências ou comunicação à equipe.',
    why: 'A anotação precisa sustentar continuidade, rastreabilidade e segurança.'
  },
  {
    better: 'Registrar apenas cuidado executado ou recusa/intercorrência conforme rotina.',
    error: 'Registrar cuidado não realizado.',
    why: 'Isso compromete segurança, ética profissional e confiabilidade do prontuário.'
  },
  {
    better: 'Usar linguagem institucional padronizada e revisar antes de finalizar.',
    error: 'Usar abreviações não padronizadas, rasurar ou copiar e colar sem revisar.',
    why: 'Pode gerar ambiguidade, erro de comunicação e risco legal.'
  },
  {
    better: 'Registrar apenas dados necessários ao cuidado, preservando confidencialidade.',
    error: 'Expor dados pessoais desnecessários.',
    why: 'O prontuário deve preservar sigilo e pertinência assistencial.'
  }
];

const references = `
Referências:
- COFEN - Resolução nº 736/2024 sobre Processo de Enfermagem.
- COFEN - Recomendações para Registros de Enfermagem no Exercício da Profissão.
- COFEN - Código de Ética dos Profissionais de Enfermagem, Resolução nº 564/2017.
- OMS/WHO - segurança do paciente e comunicação segura em passagem de cuidado.
- Protocolos institucionais e literatura de segurança do paciente.

Observações:
Conteúdo educacional. Registros devem seguir legislação profissional, protocolo institucional, normas do serviço e orientação do enfermeiro responsável.
`;

export const anotacoesContent: ClinicalItem[] = [
  annotationItem({
    featured: true,
    id: 'anotacao-checklist-segura',
    title: 'Checklist de anotação segura',
    subtitle: 'Conferência antes de registrar.',
    tags: 'anotação,checklist,registro seguro,prontuário,documentação,enfermagem',
    content: `
Quando usar:
Antes de registrar uma anotação de enfermagem, para conferir se o registro está claro, objetivo, cronológico e completo.

O que verificar:
- Data e horário do evento/cuidado.
- Identificação do cuidado realizado.
- Condição observada.
- Local anatômico, quando aplicável.
- Dados objetivos.
- Sinais e sintomas relatados.
- Procedimento realizado.
- Resposta do paciente.
- Intercorrências.
- Comunicação à equipe.
- Orientação ao paciente/familiar.
- Ausência de julgamento pessoal.
- Ausência de rasuras.
- Linguagem técnica e clara.
- Registro conforme rotina institucional.

Princípios de registro:
- Registrar em ordem cronológica.
- Usar linguagem objetiva, técnica e compreensível.
- Diferenciar dado observado de dado relatado.
- Não registrar cuidado não realizado.
- Evitar opinião pessoal, rasura, abreviação não padronizada e dados pessoais desnecessários.

Modelo base:
Às [horário], realizado/observado [cuidado ou situação]. Paciente encontra-se [condição objetiva]. Dados observados: [descrever]. Resposta do paciente: [descrever]. Comunicação/orientação: [descrever se houver]. Registro realizado conforme rotina institucional.

Erros comuns:
- Registrar sem horário.
- Usar termos vagos sem contexto.
- Omitir comunicação à equipe em intercorrência.
- Copiar modelo sem revisar.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-vs-evolucao',
    title: 'Anotação x Evolução',
    subtitle: 'Entenda a diferença na prática.',
    tags: 'anotação,evolução,diferença,processo de enfermagem,cofen,atribuição profissional',
    content: `
Quando usar:
Para diferenciar registro pontual de anotação e evolução vinculada ao Processo de Enfermagem.

Anotação de enfermagem:
- Registro pontual.
- Descreve cuidado realizado, observação, intercorrência ou resposta do paciente.
- Geralmente feita por membros da equipe de enfermagem conforme atribuição e rotina.
- Deve ser objetiva, cronológica e clara.

Evolução de enfermagem:
- Registro privativo do enfermeiro quando relacionado ao julgamento clínico do Processo de Enfermagem.
- Envolve análise da condição do paciente, respostas às intervenções e planejamento.
- Vinculada ao Processo de Enfermagem.

Alerta:
Evite transformar anotação em avaliação diagnóstica se isso não fizer parte da sua atribuição profissional.

Modelo base:
Anotação: às [horário], realizado [cuidado], observado [dado objetivo], paciente apresentou [resposta], equipe comunicada quando necessário.

Exemplo preenchido:
Às 09:00, verificados sinais vitais: PA 118x76 mmHg, FC 82 bpm, FR 18 irpm, Tax 36,5 C, SpO2 98%, nega dor. Paciente consciente, orientado e comunicativo.

Erros comuns:
- Usar diagnóstico ou julgamento clínico fora da atribuição.
- Registrar avaliação ampla sem dados objetivos.
- Misturar opinião com fato observado.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-sinais-vitais',
    title: 'Sinais vitais',
    subtitle: 'Registro de parâmetros e alterações.',
    tags: 'anotação,sinais vitais,pa,fc,fr,temperatura,spo2,dor,registro',
    content: `
Quando usar:
Ao verificar sinais vitais de rotina, reavaliação, resposta a intervenção ou alteração clínica.

O que observar:
- PA.
- FC.
- FR.
- Temperatura.
- SpO2.
- Dor quando avaliada.
- Estado geral no momento.
- Alterações e comunicação conforme protocolo.

Modelo base:
Às [horário], verificados sinais vitais: PA [valor] mmHg, FC [valor] bpm, FR [valor] irpm, Tax [valor] C, SpO2 [valor]%, dor [valor/10 ou nega dor]. Paciente encontra-se [estado geral], [conduta/comunicação se alteração].

Orientações:
- Registrar valores completos.
- Registrar dor quando avaliada.
- Comunicar alterações conforme protocolo institucional.
- Registrar reavaliação se houver intervenção.

Exemplo preenchido:
Às 07:30, verificados sinais vitais: PA 124x78 mmHg, FC 84 bpm, FR 18 irpm, Tax 36,6 C, SpO2 97%, nega dor. Paciente consciente, orientado e sem queixas no momento.

Erros comuns:
- Registrar apenas "SSVV normais" sem valores.
- Omitir dor quando avaliada.
- Não registrar comunicação em alteração relevante.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-medicacao-administrada',
    title: 'Medicação administrada',
    subtitle: 'Horário, via, dose e resposta.',
    tags: 'anotação,medicação,medicamento,administração,dose,via,horário,resposta,evento adverso',
    content: `
Quando usar:
Após administração, recusa, atraso, reação ou intercorrência relacionada a medicamento, conforme rotina institucional.

Campos essenciais:
- Horário.
- Medicamento.
- Dose.
- Via.
- Local.
- Resposta/queixa.
- Intercorrência.

Modelo base:
Às [horário], administrado [medicamento] conforme prescrição, dose [dose], via [via], em [local, se aplicável]. Paciente orientado(a), sem queixas no momento/relatou [queixa]. Mantido(a) em observação.

Alertas:
- Não registrar medicamento não administrado como administrado.
- Registrar recusa, vômito, reação ou atraso conforme rotina.
- Comunicar eventos adversos.
- Não alterar prescrição por conta própria.

Exemplo preenchido:
Às 14:00, administrado dipirona conforme prescrição, dose 1 g, via EV, em AVP de MSE pérvio. Paciente orientado, sem queixas no momento. Mantido em observação.

Erros comuns:
- Omitir dose, via ou horário.
- Não registrar recusa ou intercorrência.
- Registrar efeito terapêutico sem reavaliação documentada.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-procedimentos',
    title: 'Procedimentos realizados',
    subtitle: 'Registre técnica, local e resposta.',
    tags: 'anotação,procedimento,punção,curativo,higiene,mudança de decúbito,coleta,sonda',
    content: `
Quando usar:
Após procedimentos de enfermagem realizados conforme atribuição, prescrição, rotina ou protocolo institucional.

Exemplos:
- Punção venosa.
- Troca de curativo.
- Higiene no leito.
- Mudança de decúbito.
- Retirada de acesso.
- Coleta de exames.
- Passagem de sonda, se aplicável à rotina profissional.

Modelo base:
Às [horário], realizado [procedimento] em [local], conforme rotina/protocolo institucional. Paciente orientado(a), apresentou [tolerância/resposta]. Sem intercorrências no momento/ocorreu [descrever].

Pontos de registro:
- Nome do procedimento.
- Local anatômico ou dispositivo.
- Técnica/protocolo quando necessário.
- Material/cobertura apenas se permitido e relevante.
- Resposta do paciente e intercorrências.

Exemplo preenchido:
Às 10:00, realizada punção venosa periférica em MSD, conforme rotina institucional. Paciente orientado, tolerou procedimento, sem intercorrências no momento. AVP mantido pérvio e fixado.

Erros comuns:
- Omitir local do procedimento.
- Não registrar tolerância ou intercorrências.
- Usar termo genérico sem descrever o cuidado.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-intercorrencias',
    title: 'Intercorrências',
    subtitle: 'Eventos, condutas e comunicação.',
    tags: 'anotação,intercorrência,eventos,comunicação,equipe,sinais vitais,observação',
    content: `
Quando usar:
Quando ocorrer alteração, evento inesperado, queixa relevante, queda, reação, piora clínica, dor, vômito, sangramento ou outra situação que exija registro e comunicação.

O que registrar:
- O que aconteceu.
- Horário.
- Sinais observados.
- Dados objetivos.
- Comunicação.
- Conduta conforme orientação/protocolo.
- Resposta do paciente.

Modelo base:
Às [horário], paciente apresentou [intercorrência/sinais observados]. Verificados sinais vitais: [valores]. Realizada comunicação à equipe responsável/enfermeiro/médico às [horário]. Conduta conforme orientação/protocolo: [descrever]. Paciente permanece em observação.

Alerta:
Não inventar conduta. Registrar somente o que foi observado, realizado, orientado ou comunicado.

Exemplo preenchido:
Às 16:20, paciente referiu tontura ao levantar. Mantido sentado em segurança, verificados sinais vitais: PA 96x60 mmHg, FC 104 bpm, SpO2 97%. Enfermeiro responsável comunicado às 16:24. Paciente permanece em observação.

Erros comuns:
- Registrar apenas "intercorrência comunicada" sem descrever o evento.
- Omitir horário da comunicação.
- Registrar conduta não realizada.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-eliminacoes',
    title: 'Eliminações',
    subtitle: 'Diurese, evacuação, aspecto e volume.',
    tags: 'anotação,eliminações,diurese,evacuação,vômito,aspecto,volume,urina,fezes',
    content: `
Quando usar:
Ao observar, mensurar ou receber relato relevante sobre diurese, evacuação, vômitos, ostomias ou alterações relacionadas.

Modelos de anotação:
Diurese:
Às [horário], observado diurese [presente/ausente], aspecto [claro/concentrado/hematúrico], volume aproximado [valor, se mensurado].

Evacuação:
Às [horário], paciente apresentou evacuação [presente/ausente], aspecto [descrever], consistência [descrever], sem/com queixas associadas.

Vômitos:
Às [horário], paciente apresentou episódio de vômito, aspecto [descrever], volume aproximado [se mensurado], associado a [náusea/dor/outros]. Comunicada equipe responsável.

Pontos de registro:
- Diferenciar observado de relatado.
- Registrar aspecto, volume se mensurado e queixas associadas.
- Comunicar alterações conforme protocolo.

Exemplo preenchido:
Às 12:10, paciente apresentou evacuação presente, fezes pastosas, coloração acastanhada, sem queixas associadas no momento.

Erros comuns:
- Registrar "eliminações presentes" sem especificar.
- Não informar se volume foi mensurado ou estimado.
- Omitir vômitos, diarreia, ausência prolongada ou alteração relevante.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-curativos-feridas',
    title: 'Curativos e feridas',
    subtitle: 'Aspecto, troca e orientações.',
    tags: 'anotação,curativo,ferida,lesão,incisão,secreção,odor,sangramento,hiperemia,cobertura',
    content: `
Quando usar:
Após avaliação, troca, reforço ou observação de curativo, ferida, incisão, lesão por pressão ou outra lesão de pele.

Modelo base:
Às [horário], realizado curativo em [local], lesão/incisão com [aspecto], presença de [secreção/odor/sangramento/hiperemia/edema], utilizado [cobertura se permitido pelo protocolo], paciente orientado(a), procedimento tolerado sem intercorrências.

Orientações:
- Evitar prescrição de cobertura se não estiver no protocolo ou prescrição.
- Usar "conforme prescrição/protocolo institucional".
- Registrar localização, aspecto, exsudato, odor, bordas, pele ao redor e resposta do paciente quando pertinente.

Exemplo preenchido:
Às 09:40, realizado curativo em incisão abdominal conforme prescrição/protocolo institucional. Incisão com bordas aproximadas, sem secreção, sem odor, pele perilesional íntegra. Paciente orientado, tolerou procedimento sem intercorrências.

Erros comuns:
- Registrar apenas "curativo realizado" sem local ou aspecto.
- Indicar cobertura sem respaldo de prescrição/protocolo.
- Não registrar sinais flogísticos ou secreção quando presentes.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-dispositivos-acessos',
    title: 'Dispositivos e acessos',
    subtitle: 'Sondas, cateteres, drenos e AVP.',
    tags: 'anotação,dispositivo,acesso,avp,svd,sne,sng,dreno,cateter,curativo',
    content: `
Quando usar:
Na observação, manutenção, troca de fixação/curativo, débito, permeabilidade ou intercorrência com dispositivos e acessos.

Modelos de anotação:
AVP:
AVP em [local], pérvio/salinizado, curativo [limpo/seco/íntegro], sem/com sinais flogísticos. Mantido conforme rotina.

SVD:
SVD em sistema fechado, fixada adequadamente, drenando diurese [aspecto], volume [se mensurado].

Sonda enteral:
Sonda [SNE/SNG] posicionada/fixada em [local], dieta administrada conforme prescrição, sem intercorrências no momento.

Dreno:
Dreno em [local], fixo, débito [quantidade/aspecto se mensurado], curativo [descrever].

Pontos de registro:
- Local.
- Fixação.
- Permeabilidade ou funcionamento.
- Curativo.
- Sinais flogísticos.
- Débito e aspecto quando aplicável.

Exemplo preenchido:
AVP em MSE, pérvio e salinizado, curativo limpo, seco e íntegro, sem sinais flogísticos. Mantido conforme rotina institucional.

Erros comuns:
- Registrar dispositivo sem localização.
- Omitir fixação, aspecto de curativo ou sinais flogísticos.
- Informar dado não avaliado.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-orientacoes',
    title: 'Orientações ao paciente',
    subtitle: 'Educação, dúvidas e compreensão.',
    tags: 'anotação,orientação,paciente,familiar,cuidador,educação,compreensão,segurança',
    content: `
Quando usar:
Após orientação ao paciente, familiar ou cuidador sobre rotina, segurança, cuidado, preparo ou sinais de alerta.

Temas frequentes:
- Prevenção de quedas.
- Uso de campainha.
- Jejum.
- Preparo para exame.
- Cuidado com acesso.
- Cuidado com curativo.
- Medicação.
- Alta.
- Higiene.
- Mobilidade.

Modelo base:
Paciente/familiar orientado(a) quanto a [tema], incluindo [cuidados/sinais de alerta/uso de dispositivo/rotina]. Dúvidas esclarecidas. Compreensão verbalizada.

Pontos de registro:
- Tema orientado.
- Pessoa orientada.
- Pontos principais.
- Dúvidas esclarecidas.
- Compreensão verbalizada ou necessidade de reforço.

Exemplo preenchido:
Paciente e familiar orientados quanto à prevenção de quedas, uso da campainha e necessidade de solicitar auxílio para deambular. Dúvidas esclarecidas. Compreensão verbalizada.

Erros comuns:
- Registrar "orientado" sem dizer sobre o quê.
- Não registrar familiar/cuidador quando ele recebeu a orientação.
- Não registrar dúvidas ou compreensão quando relevante.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-passagem-plantao',
    title: 'Passagem de plantão',
    subtitle: 'Comunicação segura entre equipes.',
    tags: 'anotação,passagem de plantão,transferência,comunicação segura,sbar,turno,equipe',
    content: `
Quando usar:
Na comunicação entre equipes, turnos, setores ou transferências, como apoio à continuidade e segurança do cuidado.

O que comunicar:
- Identificação objetiva.
- Situação atual.
- Principais riscos.
- Dispositivos.
- Pendências.
- Exames.
- Medicações importantes.
- Intercorrências.
- Plano imediato.
- Comunicação clara.

Estrutura SBAR:
S - Situação.
B - Breve histórico.
A - Avaliação/achados relevantes.
R - Recomendações/pendências.

Modelo base:
S: Paciente [perfil], em [condição atual]. B: Internado por [motivo]. A: Apresenta [achados relevantes], dispositivos [descrever], sinais vitais [se necessário]. R: Pendências: [exames/medicações/cuidados/observação].

Exemplo preenchido:
S: Paciente adulto, consciente e orientado, em observação clínica. B: Internado por dor abdominal. A: AVP em MSD pérvio, sinais vitais sem alteração no período, refere dor 3/10. R: Aguardar resultado de exames e reavaliar dor conforme rotina.

Erros comuns:
- Passar informações longas sem priorização.
- Omitir riscos, dispositivos ou pendências.
- Usar linguagem ambígua.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-modelo',
    title: 'Modelo de anotação',
    subtitle: 'Texto técnico pronto para revisar.',
    tags: 'anotação,modelo,registro técnico,prontuário,enfermagem',
    content: `
Quando usar:
Como base educacional para estruturar uma anotação objetiva, cronológica e segura.

Estrutura do registro:
- Horário.
- Situação/cuidado.
- Dados objetivos observados.
- Procedimento ou conduta realizada conforme rotina.
- Resposta do paciente.
- Comunicação à equipe.
- Orientações realizadas.
- Observações relevantes.

Modelo base:
Às [horário], [situação/cuidado realizado]. Observado [dados objetivos]. Paciente refere [sintomas/queixas ou nega queixas]. Realizado [procedimento/conduta conforme rotina/protocolo]. Paciente apresentou [resposta/tolerância]. [Equipe responsável/enfermeiro/médico] comunicado(a) às [horário], se aplicável. Mantido(a) em observação/cuidados conforme rotina institucional.

Versão curta:
Às [horário], realizado [cuidado/procedimento]. Paciente [condição objetiva], [resposta]. Sem intercorrências no momento/ocorreu [descrever]. Registro conforme rotina institucional.

Campos preenchíveis:
- Horário: [preencher]
- Situação/cuidado: [preencher]
- Dados observados: [preencher]
- Procedimento/conduta realizada: [preencher]
- Resposta do paciente: [preencher]
- Comunicação à equipe: [preencher]
- Orientação realizada: [preencher]
- Observações: [preencher]

Erros comuns:
- Copiar sem revisar.
- Preencher lacunas com dados não avaliados.
- Usar termos subjetivos sem descrição objetiva.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-erros-comuns',
    title: 'Erros comuns em anotações',
    subtitle: 'O que evitar e como registrar melhor.',
    tags: 'anotação,erros comuns,boas práticas,registro seguro,prontuário',
    content: `
Quando usar:
Antes de finalizar um registro, em estudo, estágio ou revisão de boas práticas de documentação.

Erros comuns:
- Registrar sem horário.
- Usar termos vagos como "bem", "normal", "sem alteração" sem contexto.
- Registrar opinião pessoal.
- Omitir intercorrências.
- Não registrar comunicação à equipe.
- Usar abreviações não padronizadas.
- Rasurar.
- Registrar cuidado não realizado.
- Copiar e colar sem revisar.
- Expor dados pessoais desnecessários.

Forma melhor de registrar:
- Use horário, fato observado, dado objetivo, cuidado realizado, resposta e comunicação.
- Troque "bem" por achados objetivos.
- Troque "normal" por valores ou características.
- Troque opinião por relato do paciente ou achado observado.
- Registre somente o que foi realizado, observado ou comunicado.

Modelo base:
Às [horário], observado/realizado [fato ou cuidado]. Dados objetivos: [descrever]. Paciente refere [relato] ou nega [queixa]. Comunicação/orientação realizada: [descrever]. Mantido(a) conforme rotina institucional.

Exemplo preenchido:
Às 11:15, paciente referiu dor 6/10 em região lombar. Sinais vitais verificados: PA 130x82 mmHg, FC 88 bpm, SpO2 98%. Enfermeiro responsável comunicado às 11:18. Mantido em observação.

${references}
`
  }),
  annotationItem({
    featured: true,
    id: 'anotacao-rn',
    patientProfile: 'RN',
    title: 'Anotações do RN',
    subtitle: 'Alimentação, eliminações, coto e reatividade.',
    tags: 'anotação,rn,recém-nascido,alimentação,diurese,evacuação,coto umbilical,temperatura,respiração',
    content: `
Quando usar:
Em registros pontuais do recém-nascido em alojamento conjunto, observação ou unidade neonatal.

Pontos importantes para observar:
- Alimentação.
- Diurese.
- Evacuação.
- Coto umbilical.
- Coloração.
- Atividade/reatividade.
- Temperatura.
- Padrão respiratório.

Modelos de anotação:
RN em ar ambiente, ativo e reativo ao manuseio, corado, aceitando dieta por [via], diurese presente, evacuação [presente/ausente], coto umbilical [limpo/seco/sem sinais flogísticos], mantido em observação.

Sinais de alerta:
- Desconforto respiratório.
- Cianose ou palidez importante.
- Hipoatividade.
- Sucção fraca ou recusa alimentar.
- Hipotermia/hipertermia conforme protocolo.
- Vômitos biliosos ou piora do estado geral.

Exemplo preenchido:
RN em ar ambiente, ativo e reativo ao manuseio, corado, aceitando dieta por seio materno, diurese presente, evacuação ausente no período, coto umbilical limpo e seco, mantido em observação.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-gestante',
    patientProfile: 'Gestante',
    title: 'Anotações da gestante',
    subtitle: 'Queixas, PA, dor e sinais obstétricos.',
    tags: 'anotação,gestante,pa,dor,sangramento,perda de líquido,contrações,movimentação fetal',
    content: `
Quando usar:
Em registros pontuais de gestantes em triagem, observação, internação ou centro obstétrico.

Pontos importantes para observar:
- Queixas.
- PA.
- Dor.
- Sangramento.
- Perda de líquido.
- Contrações.
- Movimentação fetal, se aplicável.
- Orientações.

Modelos de anotação:
Às [horário], gestante refere [queixa]. PA [valor], dor [escala/local]. [Nega/refere] sangramento, perda de líquido e contrações. Movimentação fetal [presente/reduzida/não avaliada conforme contexto]. Orientada quanto a sinais de alerta e fluxo do atendimento.

Sinais de alerta:
- Sangramento.
- Perda de líquido.
- Dor intensa.
- Alteração de PA conforme protocolo.
- Cefaleia intensa, alterações visuais ou epigastralgia.
- Redução de movimentação fetal quando aplicável.

Exemplo preenchido:
Às 08:50, gestante refere cólicas leves. PA 116x74 mmHg, dor 3/10 em baixo ventre. Nega sangramento e perda de líquido, refere movimentação fetal presente. Orientada a comunicar piora da dor, sangramento ou perda de líquido.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-puerpera',
    patientProfile: 'Puérpera',
    title: 'Anotações da puérpera',
    subtitle: 'Lóquios, dor, ferida e amamentação.',
    tags: 'anotação,puérpera,puerpério,lóquios,dor,amamentação,ferida operatória,episiotomia',
    content: `
Quando usar:
Em registros pontuais de puérperas em alojamento conjunto, enfermaria ou recuperação.

Pontos importantes para observar:
- Lóquios.
- Dor.
- Amamentação.
- Ferida operatória/episiotomia.
- Eliminações.
- Sinais de alerta.

Modelos de anotação:
Às [horário], puérpera [consciente/orientada], refere dor [escala/local]. Lóquios [cor/quantidade/odor]. Ferida operatória/episiotomia [aspecto]. Amamentação [descrever]. Eliminações [descrever]. Orientada quanto a sinais de alerta conforme rotina.

Sinais de alerta:
- Sangramento aumentado.
- Febre.
- Dor intensa.
- Ferida com secreção, odor ou sinais flogísticos.
- Dificuldade importante de amamentação ou piora clínica.

Exemplo preenchido:
Às 14:30, puérpera consciente e orientada, refere dor incisional 3/10. Lóquios rubros em pequena quantidade, sem odor fétido. Curativo abdominal limpo e seco. Amamentação em livre demanda com auxílio. Orientada quanto à higiene e sinais de alerta.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-crianca',
    patientProfile: 'Criança',
    title: 'Anotações da criança',
    subtitle: 'Responsável, comportamento e hidratação.',
    tags: 'anotação,criança,pediatria,responsável,comportamento,alimentação,hidratação,febre,respiração',
    content: `
Quando usar:
Em registros pontuais de crianças em pediatria, observação, pronto atendimento ou internação.

Pontos importantes para observar:
- Responsável presente.
- Comportamento.
- Alimentação.
- Hidratação.
- Eliminações.
- Febre.
- Padrão respiratório.

Modelos de anotação:
Às [horário], criança acompanhada por [responsável], encontra-se [comportamento/estado geral]. Alimentação [descrever], hidratação [descrever], eliminações [descrever], temperatura [valor], padrão respiratório [descrever]. Responsável orientado(a) quanto a [tema].

Sinais de alerta:
- Letargia, irritabilidade inconsolável ou piora do comportamento.
- Febre persistente.
- Sinais de desidratação.
- Desconforto respiratório.
- Vômitos persistentes ou redução de diurese.

Exemplo preenchido:
Às 10:20, criança acompanhada pela mãe, ativa e interagindo. Aceitou dieta parcial, hidratação oral presente, diurese referida pela mãe. Tax 36,8 C, eupneica em ar ambiente. Mãe orientada quanto à segurança do leito e uso da campainha.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-adulto',
    patientProfile: 'Adulto',
    title: 'Anotações do adulto',
    subtitle: 'Registros gerais de rotina e intercorrências.',
    tags: 'anotação,adulto,rotina,dor,sinais vitais,dispositivos,procedimentos',
    content: `
Quando usar:
Em registros pontuais de rotina, procedimentos, resposta a cuidados ou intercorrências em adultos.

Pontos importantes para observar:
- Consciência/orientação.
- Queixas.
- Dor.
- Sinais vitais.
- Alimentação e eliminações.
- Mobilidade.
- Pele.
- Dispositivos.

Modelos de anotação:
Às [horário], paciente adulto [consciente/orientado], refere [queixa ou nega queixas]. Sinais vitais [descrever], dor [descrever]. Alimentação [descrever], eliminações [descrever], mobilidade [descrever], dispositivos [descrever]. Mantido conforme rotina institucional.

Sinais de alerta:
- Dor intensa ou súbita.
- Dispneia.
- Alteração neurológica.
- Instabilidade de sinais vitais.
- Sangramento, queda, reação medicamentosa ou piora clínica.

Exemplo preenchido:
Às 07:00, paciente adulto consciente e orientado, nega queixas no momento. Sinais vitais verificados, dor 0/10. Aceitou dieta oral, diurese presente, deambula com auxílio. AVP em MSE íntegro e sem sinais flogísticos.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-idoso',
    patientProfile: 'Idoso',
    title: 'Anotações do idoso',
    subtitle: 'Queda, pele, dor, mobilidade e cuidador.',
    tags: 'anotação,idoso,risco de queda,mobilidade,pele,dor,dispositivos,cuidador',
    content: `
Quando usar:
Em registros pontuais de pessoa idosa, com foco em segurança, funcionalidade e continuidade do cuidado.

Pontos importantes para observar:
- Consciência/orientação.
- Risco de queda.
- Mobilidade.
- Pele.
- Eliminações.
- Alimentação.
- Dor.
- Dispositivos.
- Acompanhante/cuidador.

Modelos de anotação:
Às [horário], pessoa idosa [consciente/orientada/confusa conforme observado], mobilidade [descrever], risco de queda [descrever], pele [descrever], alimentação [descrever], eliminações [descrever], dor [descrever], dispositivos [descrever]. Acompanhante/cuidador [presente/ausente].

Sinais de alerta:
- Confusão aguda.
- Queda ou quase queda.
- Dor intensa.
- Lesão de pele.
- Recusa alimentar, desidratação, redução de diurese ou piora funcional.

Exemplo preenchido:
Às 18:00, idoso consciente, orientado em pessoa e local, deambula com auxílio e bengala. Risco de queda mantido, campainha ao alcance e grades elevadas conforme rotina. Pele íntegra, refere dor leve em joelho direito 2/10. Filha presente e orientada.

${references}
`
  }),
  annotationItem({
    id: 'anotacao-uti',
    patientProfile: 'UTI/crítico',
    title: 'Anotações do paciente crítico/UTI',
    subtitle: 'Neurológico, suporte, dispositivos e comunicação.',
    tags: 'anotação,uti,paciente crítico,neurológico,suporte ventilatório,hemodinâmica,balanço,lesões,intercorrências',
    content: `
Quando usar:
Em registros pontuais de pacientes críticos, monitorização, dispositivos, intercorrências, balanço ou comunicação à equipe.

Pontos importantes para observar:
- Nível neurológico.
- Suporte ventilatório.
- Dispositivos.
- Hemodinâmica.
- Eliminações.
- Balanço.
- Lesões.
- Intercorrências.
- Comunicação à equipe.

Modelos de anotação:
Às [horário], paciente crítico em [condição], nível neurológico [descrever], suporte ventilatório/oxigenação [descrever], hemodinâmica [descrever], dispositivos [descrever], eliminações/balanço [descrever], pele/lesões [descrever]. Intercorrências/comunicação [descrever].

Sinais de alerta:
- Rebaixamento neurológico.
- Instabilidade hemodinâmica.
- Hipoxemia ou desconforto respiratório.
- Redução importante de diurese.
- Sangramento, lesão, dispositivo tracionado ou piora rápida.

Exemplo preenchido:
Às 06:00, paciente em leito de UTI, sedado conforme prescrição, em VMI, SpO2 96%. CVC em VJDE com curativo limpo e seco, SVD drenando diurese amarelo-clara. Pele íntegra em proeminências ósseas, mudança de decúbito realizada conforme rotina. Sem intercorrências no momento.

${references}
`
  })
];
