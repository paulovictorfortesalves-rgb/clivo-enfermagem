import { ClinicalItem } from '../types/content';

const categoryId = 'admissoes';

type AdmissionSeedInput = {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  patientProfile?: string | null;
  tags: string;
  featured?: boolean;
};

function admissionItem({
  content,
  featured = false,
  id,
  patientProfile = null,
  subtitle,
  tags,
  title
}: AdmissionSeedInput): ClinicalItem {
  return {
    category_id: categoryId,
    content: content.trim(),
    id,
    is_featured: featured ? 1 : 0,
    patient_profile: patientProfile,
    subtitle,
    tags,
    title,
    type: 'admissao'
  };
}

export const admissaoChecklistItems = [
  'Identificação do paciente',
  'Procedência',
  'Motivo da admissão',
  'Diagnóstico médico ou hipótese, se informado',
  'Queixa principal',
  'Nível de consciência',
  'Orientação',
  'Comunicação',
  'Sinais vitais',
  'Dor',
  'Alergias',
  'Medicamentos de uso contínuo',
  'Comorbidades',
  'Antecedentes relevantes',
  'Alimentação/dieta',
  'Eliminações',
  'Mobilidade',
  'Risco de queda',
  'Risco de lesão por pressão',
  'Pele e mucosas',
  'Dispositivos em uso',
  'Acessos venosos',
  'Feridas/curativos',
  'Exames/documentos trazidos',
  'Acompanhante/cuidador',
  'Pertences',
  'Orientações iniciais',
  'Pulseira/identificação, se aplicável'
];

export const admissaoGeneratorProfiles = [
  'Adulto',
  'Idoso',
  'Criança',
  'Gestante',
  'Puérpera',
  'RN',
  'UTI/crítico'
];

export const admissaoGeneratorFields = [
  {
    key: 'origin',
    label: 'Procedência',
    placeholder: 'Ex.: pronto atendimento, domicílio, centro obstétrico'
  },
  {
    key: 'reason',
    label: 'Motivo da admissão',
    placeholder: 'Ex.: dor abdominal, observação clínica, pós-parto'
  },
  {
    key: 'generalState',
    label: 'Estado geral',
    placeholder: 'Ex.: bom estado geral, regular, comunicativo'
  },
  {
    key: 'consciousness',
    label: 'Consciência/orientação',
    placeholder: 'Ex.: consciente e orientado, sonolento, confuso'
  },
  {
    key: 'vitals',
    label: 'Sinais vitais',
    placeholder: 'Ex.: PA 120x80 mmHg, FC 82 bpm, T 36,6 C, SpO2 98%'
  },
  {
    key: 'pain',
    label: 'Dor',
    placeholder: 'Ex.: nega dor / dor 4/10 em região lombar'
  },
  {
    key: 'allergies',
    label: 'Alergias',
    placeholder: 'Ex.: nega alergias / refere alergia a dipirona'
  },
  {
    key: 'medications',
    label: 'Medicamentos em uso',
    placeholder: 'Ex.: losartana 50 mg 12/12h, metformina 850 mg 12/12h'
  },
  {
    key: 'diet',
    label: 'Alimentação',
    placeholder: 'Ex.: dieta VO aceita, jejum conforme prescrição'
  },
  {
    key: 'eliminations',
    label: 'Eliminações',
    placeholder: 'Ex.: diurese presente, evacuação ausente há 2 dias'
  },
  {
    key: 'mobility',
    label: 'Mobilidade',
    placeholder: 'Ex.: deambula sem auxílio / necessita auxílio'
  },
  {
    key: 'skin',
    label: 'Pele/mucosas',
    placeholder: 'Ex.: pele íntegra, mucosas hidratadas, lesão em região sacra'
  },
  {
    key: 'devices',
    label: 'Dispositivos/acessos',
    placeholder: 'Ex.: AVP em MSD pérvio / sem dispositivos informados'
  },
  {
    key: 'risks',
    label: 'Riscos',
    placeholder: 'Ex.: risco de queda, risco de LPP, broncoaspiração'
  },
  {
    key: 'caregiver',
    label: 'Acompanhante/cuidador',
    placeholder: 'Ex.: acompanhado pela filha / sem acompanhante'
  },
  {
    key: 'notes',
    label: 'Observações',
    placeholder: 'Ex.: documentos entregues, orientações iniciais realizadas'
  }
];

const references = `
Referências:
- COFEN - Resolução nº 736/2024 sobre Processo de Enfermagem.
- Organização Mundial da Saúde - Medication safety in transitions of care.
- AHRQ - MATCH Toolkit for Medication Reconciliation.
- Protocolos institucionais e literatura de segurança do paciente.

Observações:
Conteúdo educacional. A admissão deve seguir o Processo de Enfermagem, avaliação profissional, prescrição quando houver e protocolo institucional.
`;

export const admissoesContent: ClinicalItem[] = [
  admissionItem({
    featured: true,
    id: 'admissao-checklist',
    title: 'Checklist de admissão',
    subtitle: 'Conferência inicial do paciente.',
    tags: 'admissão,checklist,segurança,paciente,coleta de dados,processo de enfermagem',
    content: `
Quando usar:
Na entrada do paciente na unidade, para organizar a avaliação inicial, segurança e continuidade do cuidado.

O que verificar:
- Identificação do paciente.
- Procedência.
- Motivo da admissão.
- Diagnóstico médico ou hipótese, se informado.
- Queixa principal.
- Nível de consciência.
- Orientação.
- Comunicação.
- Sinais vitais.
- Dor.
- Alergias.
- Medicamentos de uso contínuo.
- Comorbidades.
- Antecedentes relevantes.
- Alimentação/dieta.
- Eliminações.
- Mobilidade.
- Risco de queda.
- Risco de lesão por pressão.
- Pele e mucosas.
- Dispositivos em uso.
- Acessos venosos.
- Feridas/curativos.
- Exames/documentos trazidos.
- Acompanhante/cuidador.
- Pertences.
- Orientações iniciais.
- Pulseira/identificação, se aplicável.

Estrutura do registro:
- Dados subjetivos relatados pelo paciente, familiar ou cuidador.
- Dados objetivos obtidos na avaliação inicial e exame físico.
- Riscos identificados, dispositivos, medicações, alergias e pendências.
- Orientações realizadas e comunicação à equipe quando necessário.

Modelo base:
Admissão realizada com coleta inicial de dados, conferência de identificação, avaliação de sinais vitais, dor, alergias, medicamentos de uso contínuo, mobilidade, pele, eliminações, alimentação, dispositivos/acessos e riscos assistenciais. Orientações iniciais realizadas conforme rotina da unidade.

Erros comuns:
- Registrar apenas "admitido na unidade" sem achados objetivos.
- Omitir alergias, medicamentos, riscos e dispositivos.
- Não diferenciar dado observado de dado relatado.
- Copiar checklist sem adaptar ao paciente real.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-anamnese',
    title: 'Anamnese de enfermagem',
    subtitle: 'Histórico, queixas e antecedentes.',
    tags: 'admissão,anamnese,enfermagem,histórico,queixa,antecedentes,comorbidades',
    content: `
Quando usar:
Durante a entrevista inicial de enfermagem, para levantar necessidades de cuidado, riscos, histórico e informações relevantes para continuidade assistencial.

O que observar:
- Identificação inicial sem expor dados sensíveis desnecessários.
- Procedência.
- Motivo da internação/admissão.
- Queixa principal.
- História atual.
- Antecedentes.
- Comorbidades.
- Alergias.
- Medicamentos em uso.
- Cirurgias anteriores.
- Hábitos relevantes.
- Suporte familiar/cuidador.
- Necessidades especiais.
- Compreensão/orientação do paciente.

Pontos de registro:
- Registrar fonte da informação: paciente, familiar, cuidador, documento ou transferência.
- Evitar dados pessoais desnecessários em ambientes não seguros.
- Descrever informações relevantes ao cuidado com linguagem objetiva.
- Sinalizar dúvidas ou dados não confirmados como "não informado" ou "a confirmar".

Modelo base:
Paciente admitido(a), procedente de [procedência], referindo [queixa/motivo]. Relata antecedentes [descrever], comorbidades [descrever], alergias [informadas/negadas/não informadas] e uso de medicações contínuas [descrever se informado]. Acompanhante/cuidador [descrever]. Orientado(a) quanto à rotina inicial da unidade.

Erros comuns:
- Registrar dados pessoais desnecessários no texto clínico.
- Omitir alergias e medicamentos de uso contínuo.
- Não registrar quem forneceu a informação.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-exame-fisico',
    title: 'Exame físico inicial',
    subtitle: 'Avaliação cefalocaudal e achados.',
    tags: 'admissão,exame físico,cefalocaudal,pele,mucosas,respiratório,cardiovascular,abdome',
    content: `
Quando usar:
Na avaliação inicial do paciente admitido, como apoio à coleta de dados objetivos do Processo de Enfermagem.

O que observar:
- Estado geral.
- Nível de consciência.
- Fala/comunicação.
- Pele e mucosas.
- Cabeça/pescoço.
- Padrão respiratório.
- Ausculta respiratória, se aplicável.
- Padrão cardiovascular/perfusão.
- Abdome.
- Eliminações.
- Membros.
- Mobilidade.
- Dor.
- Dispositivos.
- Feridas, curativos e lesões.
- Segurança/riscos.

Estrutura do registro:
- Organizar os achados de forma cefalocaudal ou por sistemas.
- Priorizar dados objetivos, alterações relevantes e riscos.
- Relacionar achados ao cuidado de enfermagem e à necessidade de reavaliação.

Modelo base:
Ao exame físico inicial: paciente em [estado geral], [nível de consciência/orientação], comunicação [descrever], pele e mucosas [descrever], padrão respiratório [descrever], perfusão [descrever], abdome [descrever], eliminações [descrever], mobilidade [descrever], dor [descrever], dispositivos/acessos [descrever], riscos assistenciais [descrever].

Erros comuns:
- Registrar exame físico genérico sem alterações ou dados normais relevantes.
- Não avaliar pele, mobilidade, dor e dispositivos.
- Omitir risco de queda ou risco de lesão por pressão quando presente.

${references}
`
  }),
  admissionItem({
    id: 'admissao-sinais-vitais-dor',
    title: 'Sinais vitais e dor',
    subtitle: 'Parâmetros iniciais e escala de dor.',
    tags: 'admissão,sinais vitais,dor,pa,fc,fr,temperatura,spo2,glicemia,escala de dor',
    content: `
Quando usar:
Na entrada do paciente na unidade e sempre que a rotina institucional indicar reavaliação ou comunicação de alterações.

O que verificar:
- PA.
- FC.
- FR.
- Temperatura.
- SpO2.
- Glicemia capilar, quando indicada.
- Dor.
- Escala de dor.
- Alterações relevantes.
- Comunicação à equipe em caso de alteração conforme protocolo institucional.

Pontos de registro:
- Registrar valores, horário, local/método quando relevante e condição do paciente.
- Descrever dor com intensidade, local, característica e fatores associados quando informado.
- Não definir conduta médica. Comunicar alterações conforme protocolo institucional.

Modelo base:
Sinais vitais na admissão: PA [valor], FC [valor], FR [valor], T [valor], SpO2 [valor], glicemia capilar [quando indicada]. Dor [nega/refere], intensidade [escala], local [se informado]. Alterações comunicadas à equipe conforme protocolo institucional.

Erros comuns:
- Registrar apenas "SSVV estáveis" sem valores.
- Não usar escala de dor quando o paciente relata dor.
- Não registrar comunicação em caso de alteração relevante.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-alergias-medicamentos',
    title: 'Alergias e medicamentos',
    subtitle: 'Uso contínuo e conciliação medicamentosa.',
    tags: 'admissão,alergias,medicamentos,uso contínuo,conciliação medicamentosa,segurança medicamentosa',
    content: `
Quando usar:
Na admissão e em transições do cuidado, para apoiar segurança medicamentosa e reduzir divergências entre o uso domiciliar e a rotina institucional.

O que verificar:
- Perguntar alergias.
- Registrar tipo de reação, se informado.
- Listar medicamentos de uso contínuo.
- Dose, horário, via e frequência, se paciente souber.
- Verificar medicamentos trazidos.
- Conferir alterações recentes.
- Comunicar divergências à equipe responsável.
- Apoiar conciliação medicamentosa conforme rotina institucional.

Checklist específico:
- Alergias conferidas?
- Reação descrita?
- Medicamentos de uso contínuo listados?
- Horários conferidos?
- Medicamentos trazidos identificados?
- Divergências comunicadas?

Pontos de registro:
- Usar fontes confiáveis quando disponíveis: paciente, cuidador, receita, embalagem, relatório, farmácia ou prontuário.
- Registrar "não informado" quando o dado não for conhecido.
- Sinalizar divergências sem alterar prescrição por conta própria.

Modelo base:
Alergias [negadas/informadas/não informadas]. Reação descrita: [se informado]. Medicamentos de uso contínuo: [nome, dose, via, frequência e horário quando disponível]. Medicamentos trazidos [sim/não]. Divergências ou dúvidas comunicadas à equipe responsável conforme rotina institucional.

Erros comuns:
- Registrar alergia sem descrever reação quando ela foi informada.
- Omitir medicamentos sem prescrição, fitoterápicos, colírios, cremes ou suplementos relatados.
- Tratar conciliação como substituta de prescrição médica.

${references}
`
  }),
  admissionItem({
    id: 'admissao-risco-queda',
    title: 'Risco de queda',
    subtitle: 'Triagem e prevenção de eventos.',
    tags: 'admissão,queda,risco de queda,morse,mobilidade,segurança,prevenção',
    content: `
Quando usar:
Na admissão, em mudanças de condição clínica e conforme periodicidade definida pela instituição.

O que observar:
- Idade.
- Histórico de queda.
- Mobilidade.
- Marcha.
- Uso de dispositivos de apoio.
- Confusão/desorientação.
- Medicações associadas a risco.
- Necessidade de acompanhante.
- Orientação de segurança.

Checklist específico:
- Histórico de quedas verificado.
- Mobilidade e marcha observadas.
- Dispositivo de apoio identificado.
- Estado cognitivo/orientação registrado.
- Necessidade de acompanhante avaliada.
- Orientações de segurança realizadas.
- Escala institucional aplicada quando disponível.

Atalho:
Se a instituição utilizar escala de risco de queda, considerar o registro conforme ferramenta local. O app possui a Escala de Morse como apoio educacional.

Modelo base:
Risco de queda avaliado na admissão. Histórico de quedas [sim/não/não informado], mobilidade [descrever], marcha [descrever], cognição/orientação [descrever], dispositivo de apoio [descrever]. Orientações de segurança realizadas conforme rotina institucional.

Erros comuns:
- Omitir risco de queda em pacientes idosos, confusos ou com mobilidade reduzida.
- Registrar risco sem descrever medida/orientação de segurança.

${references}
`
  }),
  admissionItem({
    id: 'admissao-risco-lpp',
    title: 'Risco de lesão por pressão',
    subtitle: 'Pele, mobilidade e prevenção.',
    tags: 'admissão,lesão por pressão,lpp,braden,pele,mobilidade,prevenção,segurança',
    content: `
Quando usar:
Na admissão, especialmente em pacientes com mobilidade reduzida, umidade, alteração nutricional, perfusão comprometida ou permanência prolongada no leito.

O que observar:
- Mobilidade.
- Estado nutricional.
- Umidade.
- Sensibilidade.
- Perfusão.
- Pele íntegra ou lesionada.
- Proeminências ósseas.
- Necessidade de mudança de decúbito.
- Uso de escala de Braden, se disponível no app ou na instituição.

Checklist específico:
- Pele avaliada na admissão.
- Proeminências ósseas observadas.
- Mobilidade e necessidade de auxílio registradas.
- Umidade/incontinência verificadas.
- Nutrição/hidratação consideradas.
- Medidas preventivas registradas conforme protocolo.

Atalho:
Quando disponível e indicado pela instituição, utilizar a Escala de Braden para estratificar risco de lesão por pressão.

Modelo base:
Risco de lesão por pressão avaliado. Pele [íntegra/lesionada], proeminências ósseas [sem alterações/com alterações], mobilidade [descrever], umidade [descrever], nutrição/hidratação [descrever]. Medidas preventivas mantidas conforme protocolo institucional.

Erros comuns:
- Registrar pele íntegra sem avaliar áreas de pressão.
- Não documentar medidas preventivas quando o risco foi identificado.

${references}
`
  }),
  admissionItem({
    id: 'admissao-dispositivos-acessos',
    title: 'Dispositivos e acessos',
    subtitle: 'Sondas, drenos, cateteres e AVP.',
    tags: 'admissão,dispositivos,acessos,avp,cvc,svd,sne,sng,drenos,ostomias,oxigenoterapia,curativos',
    content: `
Quando usar:
Na admissão de pacientes com acesso venoso, sondas, drenos, cateteres, ostomias, oxigenoterapia, curativos ou outros dispositivos.

O que verificar:
- AVP.
- CVC.
- SVD.
- SNE/SNG.
- Drenos.
- Ostomias.
- Oxigenoterapia.
- Curativos.
- Identificação do local.
- Permeabilidade.
- Sinais flogísticos.
- Fixação.
- Débito/aspecto quando aplicável.

Pontos de registro:
- Não inventar condições.
- Se não informado, registrar: "sem dados informados sobre condições do dispositivo".
- Descrever local, aspecto, fixação, permeabilidade e intercorrências observadas.
- Comunicar alterações conforme protocolo institucional.

Modelo base:
Dispositivos/acessos na admissão: [descrever]. Local [descrever], fixação [adequada/alterada], permeabilidade [pérvio/não avaliada], sinais flogísticos [ausentes/presentes], débito/aspecto [quando aplicável]. Sem dados informados sobre condições do dispositivo quando não houver avaliação/documento disponível.

Erros comuns:
- Registrar apenas "com acesso" sem local e condição.
- Omitir sinais flogísticos, fixação ou permeabilidade.
- Informar condição não avaliada como se fosse observada.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-modelo-registro',
    title: 'Modelo de admissão',
    subtitle: 'Registro técnico de enfermagem.',
    tags: 'admissão,modelo,registro,enfermagem,anotação,processo de enfermagem',
    content: `
Quando usar:
Como apoio educacional para estruturar o registro técnico de admissão após avaliação real do paciente.

Estrutura do registro:
- Data e horário.
- Procedência e motivo da admissão.
- Estado geral, consciência/orientação e sinais vitais.
- Dor, alergias, medicamentos em uso e comorbidades relevantes.
- Pele/mucosas, mobilidade, eliminações, alimentação e dispositivos.
- Riscos, orientações, comunicação à equipe e plano de cuidados conforme protocolo.

Modelo base:
Paciente admitido(a) na unidade, proveniente de [procedência], acompanhado(a) por [acompanhante/cuidador, se houver], com queixa/motivo de admissão [descrever]. Encontra-se [nível de consciência/orientação], [estado geral], sinais vitais [descrever], referindo dor [sim/não, intensidade/local se informado]. Apresenta alergias [informadas/negadas/não informadas] e faz uso de medicações contínuas [descrever se informado]. Pele e mucosas [descrever], mobilidade [descrever], eliminações [descrever], alimentação [descrever]. Dispositivos/acessos [descrever]. Orientado(a) quanto às rotinas da unidade e medidas de segurança. Mantido(a) em observação e cuidados de enfermagem conforme prescrição/protocolo institucional.

Versão curta:
Paciente admitido(a) em [unidade], procedente de [procedência], por [motivo]. [Consciente/orientado(a)], estado geral [descrever], sinais vitais [descrever], dor [descrever]. Alergias [descrever], medicações contínuas [descrever]. Pele/mucosas, mobilidade, eliminações, alimentação e dispositivos avaliados conforme registro. Orientações iniciais realizadas conforme protocolo.

Versão completa:
Paciente admitido(a) em [data/hora], proveniente de [procedência], acompanhado(a) por [acompanhante/cuidador], com motivo de admissão [descrever]. Histórico inicial: [queixa principal, antecedentes, comorbidades, alergias e medicamentos]. Avaliação: [consciência/orientação], [estado geral], sinais vitais [valores], dor [escala/local], pele/mucosas [descrever], respiração/perfusão [descrever], abdome/eliminações [descrever], alimentação [descrever], mobilidade [descrever], riscos [queda/LPP/outros], dispositivos/acessos [descrever]. Orientações realizadas: [rotina, segurança, campainha, acompanhante]. Pendências/comunicações: [descrever]. Mantido(a) em observação e cuidados de enfermagem conforme prescrição/protocolo institucional.

Campos preenchíveis:
- Procedência: [preencher]
- Motivo: [preencher]
- Acompanhante/cuidador: [preencher]
- Consciência/orientação: [preencher]
- Estado geral: [preencher]
- Sinais vitais: [preencher]
- Dor: [preencher]
- Alergias: [preencher]
- Medicamentos em uso: [preencher]
- Alimentação: [preencher]
- Eliminações: [preencher]
- Mobilidade: [preencher]
- Pele/mucosas: [preencher]
- Dispositivos/acessos: [preencher]
- Riscos: [preencher]
- Observações: [preencher]

Erros comuns:
- Copiar modelo sem revisar.
- Registrar dados não avaliados.
- Omitir fonte da informação, riscos, alergias ou medicamentos.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-adulto',
    patientProfile: 'Adulto',
    title: 'Admissão do adulto',
    subtitle: 'Avaliação inicial do adulto em unidade assistencial.',
    tags: 'admissão,adulto,avaliação inicial,clínica,cirúrgica,registro',
    content: `
Quando usar:
Na admissão de pessoa adulta em enfermaria, observação, clínica médica, clínica cirúrgica ou transferência de setor.

Foco da avaliação:
- Queixa principal e história atual.
- Comorbidades, alergias e medicamentos em uso.
- Sinais vitais, dor e estado geral.
- Pele/mucosas, mobilidade, eliminações e alimentação.
- Dispositivos, acessos, curativos e riscos assistenciais.

Checklist específico:
- Identificação e procedência conferidas.
- Queixa/motivo registrado.
- Sinais vitais e dor avaliados.
- Alergias e medicamentos listados.
- Pele, mobilidade e eliminações avaliadas.
- Dispositivos/acessos descritos.
- Orientações iniciais realizadas.

Sinais de alerta:
- Rebaixamento de consciência.
- Dispneia, SpO2 baixa ou desconforto respiratório.
- Dor intensa ou súbita.
- Instabilidade hemodinâmica.
- Sangramento, queda, piora do estado geral ou alteração neurológica.

Pontos de registro:
- Distinguir relato do paciente de achado observado.
- Registrar alterações comunicadas conforme protocolo institucional.
- Não definir conduta médica.

Modelo base:
Adulto admitido(a) em [unidade], procedente de [procedência], por [motivo]. Encontra-se [consciência/orientação], estado geral [descrever], sinais vitais [descrever], dor [descrever]. Alergias [descrever], medicações de uso contínuo [descrever]. Pele/mucosas [descrever], mobilidade [descrever], eliminações [descrever], alimentação [descrever], dispositivos/acessos [descrever]. Orientado(a) quanto à rotina e segurança da unidade.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-idoso',
    patientProfile: 'Idoso',
    title: 'Admissão do idoso',
    subtitle: 'Segurança, pele, funcionalidade e polifarmácia.',
    tags: 'admissão,idoso,risco de queda,lesão por pressão,polifarmácia,cognição,mobilidade,cuidador',
    content: `
Quando usar:
Na admissão de pessoa idosa, especialmente quando houver fragilidade, dependência funcional, múltiplas medicações ou risco assistencial aumentado.

Foco da avaliação:
- Risco de queda.
- Risco de lesão por pressão.
- Polifarmácia.
- Cognição.
- Mobilidade.
- Suporte familiar/cuidador.
- Nutrição.
- Pele.
- Continência.
- Risco de delirium, se aplicável.

Checklist específico:
- Cognição/orientação comparada ao basal quando possível.
- Histórico de quedas verificado.
- Mobilidade, marcha e dispositivos de apoio avaliados.
- Pele e áreas de pressão observadas.
- Medicações de uso contínuo listadas.
- Continência, nutrição e hidratação verificadas.
- Cuidador/rede de apoio identificado.

Sinais de alerta:
- Confusão aguda ou alteração súbita do comportamento.
- Queda recente ou instabilidade importante.
- Desidratação, recusa alimentar ou perda funcional aguda.
- Lesão de pele, dor intensa, dispneia ou piora clínica.

Pontos de registro:
- Registrar funcionalidade e necessidade de auxílio.
- Informar se dados foram fornecidos pelo paciente ou cuidador.
- Sinalizar divergências medicamentosas à equipe responsável.

Modelo base:
Pessoa idosa admitida em [unidade], procedente de [procedência], acompanhada por [cuidador/familiar]. Encontra-se [consciência/orientação/cognição], estado geral [descrever], sinais vitais [descrever], dor [descrever]. Mobilidade [descrever], risco de queda [descrever], pele/risco de LPP [descrever], continência/eliminações [descrever], nutrição/alimentação [descrever]. Alergias [descrever], medicações de uso contínuo [descrever]. Orientações de segurança realizadas.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-crianca',
    patientProfile: 'Criança',
    title: 'Admissão pediátrica/criança',
    subtitle: 'Responsável, peso, comportamento e segurança.',
    tags: 'admissão,criança,pediatria,responsável,peso,vacinação,alimentação,hidratação,febre,respiração',
    content: `
Quando usar:
Na admissão de criança em pediatria, observação, pronto atendimento, enfermaria ou transferência de setor.

Foco da avaliação:
- Responsável presente.
- Peso.
- Idade.
- Vacinação, se pertinente.
- Alimentação.
- Hidratação.
- Eliminações.
- Febre.
- Padrão respiratório.
- Comportamento.
- Segurança.

Checklist específico:
- Responsável identificado.
- Idade e peso registrados.
- Queixa/motivo descrito.
- Temperatura, dor e sinais vitais conforme rotina.
- Alimentação, hidratação e eliminações avaliadas.
- Padrão respiratório observado.
- Comportamento e interação registrados.
- Segurança do leito/orientações ao responsável realizadas.

Sinais de alerta:
- Letargia, irritabilidade inconsolável ou alteração importante do comportamento.
- Desconforto respiratório, tiragens ou cianose.
- Febre persistente, sinais de desidratação, vômitos persistentes.
- Recusa alimentar importante ou redução de diurese.

Pontos de registro:
- Distinguir relato do responsável de achado observado.
- Registrar orientações ao responsável.
- Evitar dados identificáveis desnecessários.

Modelo base:
Criança admitida em [unidade], acompanhada por [responsável], procedente de [procedência], por [motivo]. Idade [idade], peso [peso se informado]. Encontra-se [comportamento/estado geral], sinais vitais [descrever], dor [descrever], padrão respiratório [descrever]. Alimentação/hidratação [descrever], eliminações [descrever], pele/mucosas [descrever], dispositivos/acessos [descrever]. Responsável orientado quanto à rotina e medidas de segurança.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-gestante',
    patientProfile: 'Gestante',
    title: 'Admissão da gestante',
    subtitle: 'Queixas obstétricas, IG e sinais de alerta.',
    tags: 'admissão,gestante,obstetrícia,idade gestacional,dum,dpp,sangramento,perda de líquido,contrações,movimentação fetal',
    content: `
Quando usar:
Na entrada da gestante em triagem obstétrica, pronto atendimento, centro obstétrico, internação ou transferência.

Foco da avaliação:
- Idade gestacional.
- DUM/DPP, se informado.
- Queixas obstétricas.
- Sangramento.
- Perda de líquido.
- Contrações.
- Movimentação fetal, se aplicável.
- PA.
- Dor.
- Sinais de alerta.

Checklist específico:
- IG e fonte do cálculo registradas quando informadas.
- Queixa/motivo descrito.
- PA, dor e sinais vitais registrados conforme rotina.
- Sangramento, perda de líquido e contrações questionados.
- Movimentação fetal registrada quando aplicável.
- Alergias, medicações e comorbidades verificadas.
- Acompanhante e orientações iniciais registrados.

Sinais de alerta:
- Sangramento vaginal.
- Perda de líquido.
- Redução ou ausência de movimentação fetal quando aplicável.
- Cefaleia intensa, alterações visuais, epigastralgia.
- PA alterada conforme protocolo, dor intensa ou piora do estado geral.

Pontos de registro:
- Não interpretar achados obstétricos fora da competência/protocolo.
- Comunicar alterações conforme rotina institucional.
- Registrar fonte da IG: DUM, USG, cartão pré-natal ou relato.

Modelo base:
Gestante admitida em [unidade], procedente de [procedência], IG [semanas+dias] por [DUM/USG/cartão/relato], acompanhada por [acompanhante]. Refere [queixa/motivo]. [Nega/refere] sangramento, perda de líquido, contrações e alteração de movimentação fetal quando aplicável. Sinais vitais [descrever], dor [descrever]. Alergias e medicações [descrever]. Orientada quanto à rotina e sinais de alerta conforme protocolo.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-puerpera',
    patientProfile: 'Puérpera',
    title: 'Admissão da puérpera',
    subtitle: 'Puerpério, lóquios, feridas e amamentação.',
    tags: 'admissão,puérpera,puerpério,pós-parto,lóquios,involução uterina,amamentação,ferida operatória,episiotomia',
    content: `
Quando usar:
Na chegada da puérpera à unidade, alojamento conjunto, enfermaria, recuperação ou transferência após parto.

Foco da avaliação:
- Tipo de parto.
- Tempo de pós-parto.
- Lóquios.
- Involução uterina, se avaliada.
- Dor.
- Ferida operatória/episiotomia.
- Amamentação.
- Sinais de infecção.
- Vínculo com RN.

Checklist específico:
- Tipo de parto e tempo de pós-parto registrados.
- Sinais vitais e dor avaliados.
- Lóquios descritos.
- Ferida operatória/episiotomia avaliada quando aplicável.
- Amamentação e vínculo com RN observados.
- Eliminações e deambulação verificadas.
- Orientações iniciais realizadas.

Sinais de alerta:
- Sangramento aumentado, odor fétido ou sinais de choque.
- Febre, dor intensa, ferida com secreção ou sinais flogísticos.
- Dificuldade importante de amamentação, sofrimento emocional intenso ou piora clínica.

Pontos de registro:
- Registrar dados observados e dados relatados.
- Não omitir orientações sobre higiene, deambulação segura e sinais de alerta.
- Comunicar alterações conforme protocolo institucional.

Modelo base:
Puérpera admitida em [unidade], pós-parto [vaginal/cesárea] há [tempo], acompanhada por [acompanhante/RN]. Encontra-se [consciência/orientação], sinais vitais [descrever], dor [escala/local]. Lóquios [quantidade/cor/odor], útero [se avaliado], ferida operatória/episiotomia [descrever]. Amamentação [descrever], vínculo com RN [descrever]. Orientada quanto à rotina, higiene, mobilização segura, amamentação e sinais de alerta conforme protocolo.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-rn',
    patientProfile: 'RN',
    title: 'Admissão do RN',
    subtitle: 'Respiração, coloração, sucção e coto umbilical.',
    tags: 'admissão,rn,recém-nascido,neonato,peso,idade gestacional,respiração,sucção,coto umbilical,icterícia',
    content: `
Quando usar:
Na admissão do recém-nascido em alojamento conjunto, observação, unidade neonatal ou transferência.

Foco da avaliação:
- Idade em horas/dias.
- Peso.
- Idade gestacional.
- Padrão respiratório.
- Coloração.
- Atividade/reatividade.
- Sucção/alimentação.
- Diurese.
- Evacuação.
- Coto umbilical.
- Temperatura.
- Icterícia.
- Sinais de alerta.

Checklist específico:
- Identificação do RN e responsável conferida.
- Idade, IG e peso registrados quando disponíveis.
- Respiração, coloração e temperatura avaliadas.
- Atividade/reatividade descrita.
- Sucção/alimentação observada ou relatada.
- Diurese e evacuação registradas.
- Coto umbilical avaliado.
- Orientações à mãe/responsável realizadas.

Sinais de alerta:
- Desconforto respiratório, cianose ou apneia.
- Hipoatividade importante, sucção fraca/ausente ou recusa alimentar.
- Hipotermia/hipertermia conforme protocolo.
- Icterícia intensa, vômitos biliosos, ausência de diurese ou piora do estado geral.

Pontos de registro:
- Registrar o que foi observado e o que foi relatado pela mãe/responsável.
- Evitar termos vagos como "RN bem" sem dados objetivos.
- Comunicar alterações conforme protocolo institucional.

Modelo base:
RN admitido em [unidade], procedente de [procedência], acompanhado por [mãe/responsável]. Idade [horas/dias], IG [semanas], peso [valor se informado]. Encontra-se [ativo/reativo/hipoativo], padrão respiratório [descrever], coloração [descrever], temperatura [valor], sucção/alimentação [descrever], diurese [descrever], evacuação [descrever], coto umbilical [descrever], icterícia [ausente/presente se observada]. Orientações realizadas à mãe/responsável conforme rotina.

${references}
`
  }),
  admissionItem({
    featured: true,
    id: 'admissao-uti',
    patientProfile: 'UTI/crítico',
    title: 'Admissão de paciente crítico/UTI',
    subtitle: 'Neurológico, ventilação, hemodinâmica e dispositivos.',
    tags: 'admissão,uti,paciente crítico,glasgow,suporte ventilatório,hemodinâmica,drogas vasoativas,dispositivos invasivos,monitorização',
    content: `
Quando usar:
Na admissão ou recebimento de paciente crítico em UTI, sala de emergência, unidade semi-intensiva ou transferência de maior complexidade.

Foco da avaliação:
- Nível neurológico.
- Glasgow.
- Suporte ventilatório.
- Oxigenação.
- Hemodinâmica.
- Drogas vasoativas, se houver.
- Dispositivos invasivos.
- Acessos.
- Eliminações.
- Lesões.
- Riscos.
- Monitorização.

Checklist específico:
- Origem e motivo da admissão descritos.
- Nível neurológico/Glasgow registrado quando aplicável.
- Suporte ventilatório e oxigenação descritos.
- Sinais vitais e monitorização registrados.
- Drogas vasoativas informadas se houver.
- Dispositivos invasivos e acessos descritos.
- Pele, lesões, eliminações e riscos avaliados.
- Pendências e comunicação de transferência registradas.

Sinais de alerta:
- Instabilidade hemodinâmica.
- Rebaixamento neurológico ou alteração de Glasgow.
- Hipoxemia, desconforto respiratório ou falha de suporte.
- Sangramento, alteração perfusional, redução importante de diurese ou piora rápida.

Pontos de registro:
- Registrar parâmetros informados pela equipe de origem e achados observados.
- Descrever dispositivos com local, fixação, permeabilidade e sinais de alteração.
- Não ajustar conduta ou prescrição fora da competência/protocolo.

Modelo base:
Paciente crítico admitido(a) em [unidade], procedente de [origem], por [motivo]. Nível neurológico [descrever], Glasgow [valor se aplicável], suporte ventilatório/oxigenação [descrever], hemodinâmica [descrever], sinais vitais/monitorização [descrever]. Em uso de drogas vasoativas [sim/não/descrever se informado]. Dispositivos/acessos [descrever], eliminações [descrever], pele/lesões [descrever], riscos [descrever]. Mantido(a) sob monitorização e cuidados conforme prescrição/protocolo institucional.

${references}
`
  })
];
