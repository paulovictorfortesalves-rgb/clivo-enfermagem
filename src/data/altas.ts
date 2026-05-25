import { ClinicalItem } from '../types/content';

const references = [
  'Organização Mundial da Saúde. Medication safety in transitions of care. Technical report, 2019.',
  'AHRQ. Strategy 4: Care Transitions From Hospital to Home - IDEAL Discharge Planning.',
  'NICE NG27. Transition between inpatient hospital settings and community or care home settings.',
  'Literatura de segurança do paciente sobre alta responsável, transição e continuidade do cuidado.'
].join('\n');

const educationalNotice =
  'Conteúdo educacional. A alta deve seguir prescrição, avaliação multiprofissional e protocolo institucional.';

export const altasContent: ClinicalItem[] = [
  {
    id: 'alta-checklist-segura',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Checklist de alta segura',
    subtitle: 'Conferência antes da saída do paciente.',
    content: `
Quando usar:
Antes da saída do paciente, para conferir orientações, pendências, segurança medicamentosa e continuidade do cuidado.

Pontos essenciais:
- Identificação do paciente.
- Diagnóstico ou condição principal.
- Condições clínicas no momento da alta.
- Nível de consciência e orientação.
- Sinais vitais recentes, quando aplicável.
- Dor e controle álgico.
- Alimentação e dieta conforme prescrição.
- Diurese, evacuação e outras eliminações.
- Mobilidade, necessidade de auxílio e risco de queda.
- Pele, lesões, feridas e curativos.
- Dispositivos em uso, como sondas, drenos, cateteres, ostomias ou acessos.
- Medicamentos prescritos, suspensos, alterados ou iniciados.
- Exames pendentes, resultados relevantes e orientações recebidas.
- Retorno, encaminhamento, UBS, ambulatório ou contrarreferência.
- Cuidador ou familiar orientado.
- Compreensão validada por teach-back.
- Dúvidas sanadas e orientações registradas.

Orientações e segurança:
- Incluir paciente, familiar e cuidador no planejamento da alta.
- Discutir como será a rotina em casa, medicamentos, sinais de alerta, exames e retornos.
- Educar em linguagem simples e confirmar compreensão.
- Ouvir dúvidas, preferências e preocupações.
- Registrar orientações realizadas e pendências para continuidade do cuidado.

Sinais de alerta:
- Febre, piora da dor, falta de ar, sangramento, secreção purulenta ou piora do estado geral.
- Confusão mental, queda, vômitos persistentes, reação medicamentosa ou redução importante de diurese.
- Orientar busca de atendimento conforme gravidade, serviço de referência e protocolo institucional.

Modelo base:
Checklist de alta conferido. Paciente/familiar/cuidador orientado quanto a cuidados domiciliares, medicações prescritas, sinais de alerta, retornos e encaminhamentos. Dúvidas esclarecidas e compreensão avaliada por retorno verbal.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,checklist,segurança do paciente,teach-back,IDEAL,continuidade do cuidado,orientações',
    is_featured: 1
  },
  {
    id: 'alta-orientacoes-paciente-cuidador',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Orientações ao paciente e cuidador',
    subtitle: 'Cuidados, sinais de alerta e rotina em casa.',
    content: `
Quando usar:
No preparo da saída hospitalar, para organizar orientações ao paciente, família ou cuidador responsável.

Pontos essenciais:
- Explicar a condição ou motivo da internação em linguagem simples.
- Orientar cuidados em casa e limitações conforme prescrição.
- Reforçar dieta, hidratação, repouso, mobilidade e segurança.
- Orientar higiene, prevenção de infecção e cuidados com curativos ou dispositivos.
- Explicar sinais de alerta e serviço de referência em caso de piora.
- Confirmar retorno agendado, exames pendentes e encaminhamentos.
- Evitar coleta ou registro desnecessário de dados pessoais identificáveis.

Orientações e segurança:
- Usar frases curtas e confirmar compreensão com teach-back.
- Pedir ao paciente ou cuidador que explique com suas palavras os próximos passos.
- Registrar dúvidas relevantes e comunicação realizada.
- Considerar barreiras de compreensão, alfabetização em saúde, limitações físicas e apoio familiar.

Sinais de alerta:
- Febre, dor intensa, falta de ar, sangramento, vômitos persistentes, confusão mental, queda, piora do estado geral ou reação medicamentosa.

Modelo base:
Paciente/familiar/cuidador orientado quanto a cuidados domiciliares, dieta e hidratação conforme prescrição, segurança no domicílio, sinais de alerta, retorno e encaminhamentos. Compreensão avaliada por retorno verbal.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,orientação,cuidador,paciente,teach-back,cuidados domiciliares',
    is_featured: 1
  },
  {
    id: 'alta-revisao-medicamentosa',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Revisão medicamentosa na alta',
    subtitle: 'Medicamentos, horários, alterações e riscos.',
    content: `
Quando usar:
Na transição do cuidado, para reduzir discrepâncias, dúvidas e riscos relacionados a medicamentos na alta.

Pontos essenciais:
- Conferir prescrição de alta e medicamentos de uso contínuo.
- Identificar medicamentos iniciados, suspensos ou alterados.
- Orientar dose, horário, via, duração e cuidados conforme prescrição.
- Confirmar alergias e histórico de reação adversa.
- Alertar sobre sinais de risco e quando procurar assistência.
- Orientar armazenamento e acesso ao medicamento.
- Verificar se paciente/cuidador compreendeu os horários e mudanças.
- Registrar dúvidas, orientação realizada e encaminhamento quando necessário.

Orientações e segurança:
- A segurança medicamentosa na transição exige informação clara e lista atualizada.
- Não orientar uso individual fora da prescrição.
- Em dúvida, consultar prescrição, farmacêutico, equipe médica, enfermeiro responsável ou protocolo institucional.

Sinais de alerta:
- Reação alérgica, falta de ar, edema, rash cutâneo, sangramento, tontura intensa, confusão, hipoglicemia/hiperglicemia quando aplicável ou piora clínica após início de medicamento.

Modelo base:
Realizada orientação sobre medicamentos prescritos na alta, incluindo horários, via, duração, mudanças em relação ao uso prévio, alergias e sinais de alerta. Paciente/cuidador demonstrou compreensão por retorno verbal.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,medicamentos,segurança medicamentosa,conciliação,transição do cuidado,OMS',
    is_featured: 1
  },
  {
    id: 'alta-retornos-encaminhamentos',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Retornos e encaminhamentos',
    subtitle: 'Consultas, UBS, ambulatório e exames.',
    content: `
Quando usar:
Ao organizar a continuidade do cuidado após alta hospitalar.

Pontos essenciais:
- Confirmar consulta de retorno e serviço responsável.
- Orientar UBS, ambulatório, especialista, reabilitação ou atenção domiciliar quando aplicável.
- Conferir exames pendentes e retirada de resultados.
- Orientar retirada de pontos, troca de curativo ou reavaliação de dispositivo conforme prescrição.
- Registrar contrarreferência e encaminhamentos.
- Confirmar telefone, documento ou guia entregue quando houver rotina institucional.

Orientações e segurança:
- A alta deve funcionar como transição do cuidado, não como encerramento isolado.
- Informações de retorno precisam ser claras para paciente e rede de atenção.
- Registrar pendências que exigem acompanhamento.

Sinais de alerta:
- Piora do estado geral, falta de ar, dor intensa, febre, sangramento, queda, alteração neurológica ou qualquer sinal definido no plano de alta.

Modelo base:
Orientado paciente/familiar/cuidador quanto a retornos, encaminhamentos, exames pendentes e unidade de referência. Registradas pendências para continuidade do cuidado e reforçados sinais de alerta.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,retorno,encaminhamento,UBS,APS,contrarreferência,continuidade do cuidado',
    is_featured: 0
  },
  {
    id: 'alta-feridas-dispositivos',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Feridas, curativos e dispositivos',
    subtitle: 'Curativos, sondas, drenos, acessos e cateteres.',
    content: `
Quando usar:
Na alta de paciente com ferida, incisão, curativo, ostomia, sonda, dreno, cateter, acesso ou outro dispositivo.

Pontos essenciais:
- Identificar tipo e local da ferida, incisão ou dispositivo.
- Registrar aspecto do curativo e pele ao redor.
- Orientar higiene e proteção conforme protocolo institucional.
- Orientar troca de curativo apenas conforme prescrição/protocolo.
- Conferir sinais de infecção ou obstrução.
- Orientar cuidados com sondas, drenos, cateteres, ostomias e acessos conforme rotina.
- Informar quando procurar assistência.

Orientações e segurança:
- Não prescrever técnica específica sem protocolo ou prescrição.
- Orientar paciente/cuidador a não tracionar dispositivos e a manter fixação conforme rotina.
- Registrar se cuidador recebeu orientação e demonstrou compreensão.

Sinais de alerta:
- Febre, secreção purulenta, mau odor, sangramento, dor crescente, vermelhidão/calor importante, edema, abertura de ferida, saída acidental de dispositivo, obstrução ou débito anormal.

Modelo base:
Orientado paciente/cuidador quanto aos cuidados com [ferida/curativo/dispositivo], higiene, sinais de alerta, retorno e conduta conforme prescrição/protocolo institucional. Aspecto observado e orientações registradas.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,ferida,curativo,sonda,dreno,cateter,ostomia,dispositivo',
    is_featured: 0
  },
  {
    id: 'alta-sinais-alerta-pos-alta',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Sinais de alerta pós-alta',
    subtitle: 'Quando orientar retorno imediato.',
    content: `
Quando usar:
Ao orientar paciente, familiar ou cuidador sobre situações que exigem busca de atendimento após a alta.

Pontos essenciais:
- Febre.
- Piora da dor ou dor intensa.
- Falta de ar ou desconforto respiratório.
- Sangramento.
- Secreção purulenta, vermelhidão, calor importante ou abertura de ferida.
- Vômitos persistentes.
- Confusão mental, sonolência incomum ou alteração neurológica.
- Queda.
- Piora do estado geral.
- Reação medicamentosa.
- Redução importante de diurese.
- Sinais de hipoglicemia ou hiperglicemia quando aplicável.

Orientações e segurança:
- Orientar busca de atendimento conforme gravidade, serviço de referência e protocolo institucional.
- Reforçar que sinais de alerta devem ser individualizados conforme diagnóstico e plano de alta.

Sinais de alerta:
- Usar a lista acima como base e complementar com sinais específicos da condição clínica.

Modelo base:
Paciente/familiar/cuidador orientado quanto a sinais de alerta pós-alta e serviço de referência para busca de atendimento. Orientado a seguir plano de alta, prescrição e protocolo institucional.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,sinais de alerta,retorno imediato,segurança do paciente,pós-alta',
    is_featured: 1
  },
  {
    id: 'alta-modelo-registro',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Modelo de evolução de alta',
    subtitle: 'Registro técnico em enfermagem.',
    content: `
Quando usar:
No registro de enfermagem relacionado à alta, após avaliação e prescrição da equipe responsável.

Estrutura do registro:
- Perfil do paciente.
- Diagnóstico ou condição.
- Estado geral e nível de consciência.
- Sinais vitais, se disponíveis e relevantes.
- Alimentação e eliminações.
- Mobilidade e risco de queda.
- Feridas, curativos ou dispositivos.
- Medicamentos e orientações de alta.
- Retorno e encaminhamentos.
- Acompanhante/cuidador.
- Dúvidas esclarecidas e compreensão avaliada.

Modelo base:
Paciente em alta hospitalar conforme avaliação/prescrição da equipe responsável. Encontra-se [consciente/orientado], [estado geral], sinais vitais [descrever se disponíveis], aceitando [dieta], eliminações [presentes/alteradas], deambulando [com/sem auxílio] ou mobilidade [descrever]. Orientado(a) paciente/familiar/cuidador quanto a cuidados domiciliares, medicações prescritas, sinais de alerta, retorno/encaminhamentos e cuidados com [curativo/dispositivo, se houver]. Dúvidas esclarecidas e compreensão avaliada. Alta acompanhada por [familiar/cuidador], com orientações registradas.

Versão curta:
Paciente em alta conforme avaliação/prescrição da equipe responsável. Orientado(a) quanto a cuidados domiciliares, medicações prescritas, sinais de alerta e retorno. Dúvidas esclarecidas e compreensão avaliada.

Versão completa:
Paciente em alta hospitalar conforme avaliação/prescrição da equipe responsável. Encontra-se [estado geral], [nível de consciência], sinais vitais [descrever], aceitando [dieta], eliminações [descrever], mobilidade [descrever]. Apresenta [feridas/curativos/dispositivos, se houver]. Orientado(a) paciente/familiar/cuidador quanto a cuidados domiciliares, medicações prescritas, sinais de alerta, retorno/encaminhamentos, exames pendentes e cuidados com dispositivos/curativos conforme prescrição/protocolo. Dúvidas esclarecidas, compreensão avaliada por retorno verbal e alta acompanhada por [familiar/cuidador].

Campos preenchíveis:
- Perfil do paciente.
- Diagnóstico/condição.
- Estado geral.
- Sinais vitais.
- Alimentação.
- Eliminações.
- Mobilidade.
- Feridas/curativos/dispositivos.
- Medicamentos/orientações.
- Retorno/encaminhamento.
- Acompanhante/cuidador.
- Observações.

Exemplo preenchido:
Paciente em alta hospitalar conforme avaliação da equipe responsável. Encontra-se consciente, orientado, em bom estado geral, afebril, aceitando dieta conforme prescrição, diurese presente e evacuação referida. Deambula com auxílio. Orientado paciente e familiar quanto a medicações prescritas, sinais de alerta, retorno ambulatorial e cuidados domiciliares. Dúvidas esclarecidas e compreensão avaliada por retorno verbal.

Erros comuns:
- Registrar alta sem mencionar orientações realizadas.
- Omitir acompanhante/cuidador quando relevante.
- Não registrar sinais de alerta, retorno ou encaminhamento.
- Usar modelo sem adaptar ao paciente real.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,evolução,registro,modelo de alta,enfermagem,gerador',
    is_featured: 1
  },
  {
    id: 'alta-responsavel',
    type: 'alta',
    category_id: 'altas',
    patient_profile: null,
    title: 'Alta responsável',
    subtitle: 'Continuidade do cuidado e rede de atenção.',
    content: `
Quando usar:
No planejamento da transição entre hospital, domicílio, UBS, ambulatório, atenção domiciliar ou outro ponto da rede.

Pontos essenciais:
- Alta como transição do cuidado, não como evento isolado.
- Comunicação clara entre hospital, paciente, família e rede.
- Contrarreferência quando aplicável.
- Continuidade do tratamento e acompanhamento.
- Identificação de necessidades pós-alta.
- Orientação para autocuidado seguro.
- Considerar vulnerabilidade social, suporte familiar e acesso ao serviço.

Orientações e segurança:
- Integrar paciente e família ao plano de alta desde cedo.
- Registrar pendências, riscos e encaminhamentos.
- Priorizar comunicação objetiva para evitar reinternações evitáveis e eventos adversos.

Sinais de alerta:
- Definir sinais específicos da condição clínica e reforçar serviço de referência.

Modelo base:
Plano de alta organizado com orientações ao paciente/familiar/cuidador, encaminhamentos, retorno e informações para continuidade do cuidado. Pendências registradas e compreensão avaliada.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta responsável,transição do cuidado,continuidade,contrarreferência,APS,UBS,IDEAL',
    is_featured: 0
  },
  {
    id: 'alta-adulto',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'Adulto',
    title: 'Alta do adulto',
    subtitle: 'Orientações gerais para paciente adulto.',
    content: `
Quando usar:
Na alta hospitalar de paciente adulto, ajustando o registro ao diagnóstico, prescrição e plano terapêutico.

Pontos essenciais:
- Estado geral, sinais vitais e queixas.
- Dieta, hidratação, eliminações e mobilidade.
- Dor, feridas, curativos e dispositivos.
- Medicamentos prescritos e mudanças em uso prévio.
- Retorno, exames pendentes e encaminhamentos.
- Suporte familiar/cuidador quando necessário.

Sinais de alerta:
- Febre, falta de ar, dor intensa, sangramento, vômitos persistentes, confusão, queda, reação medicamentosa ou piora do estado geral.

Modelo base:
Paciente adulto em alta conforme avaliação/prescrição da equipe. Orientado quanto a cuidados domiciliares, medicações, sinais de alerta, retorno e encaminhamentos. Compreensão avaliada e dúvidas esclarecidas.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,adulto,orientação,registro,sinais de alerta',
    is_featured: 0
  },
  {
    id: 'alta-idoso',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'Idoso',
    title: 'Alta do idoso',
    subtitle: 'Quedas, polifarmácia e suporte familiar.',
    content: `
Quando usar:
Na alta de pessoa idosa, considerando funcionalidade, risco de queda, polifarmácia e rede de apoio.

Pontos essenciais:
- Mobilidade, equilíbrio, necessidade de auxílio e risco de queda.
- Suporte familiar/cuidador e segurança domiciliar.
- Polifarmácia e compreensão das medicações.
- Estado cognitivo, orientação e capacidade de autocuidado.
- Nutrição, hidratação, eliminações e pele.
- Retorno, UBS, ambulatório e encaminhamentos.

Orientações e segurança:
- Validar compreensão com paciente e cuidador.
- Orientar adaptação segura do domicílio conforme avaliação da equipe.
- Conferir lista atualizada de medicamentos.

Sinais de alerta:
- Queda, confusão, sonolência incomum, falta de ar, febre, dor intensa, redução de diurese, reação medicamentosa ou piora funcional.

Modelo base:
Pessoa idosa em alta conforme avaliação/prescrição da equipe. Orientado paciente/cuidador quanto a medicações, risco de queda, segurança domiciliar, sinais de alerta, retorno e continuidade do cuidado.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,idoso,risco de queda,polifarmácia,cuidador,segurança domiciliar',
    is_featured: 1
  },
  {
    id: 'alta-crianca',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'Criança',
    title: 'Alta pediátrica',
    subtitle: 'Orientação ao responsável e sinais de alerta.',
    content: `
Quando usar:
Na alta de criança, com foco no responsável legal/cuidador e sinais de alerta pediátricos.

Pontos essenciais:
- Orientar responsável sobre alimentação, hidratação e rotina em casa.
- Confirmar medicações conforme prescrição.
- Observar febre, padrão respiratório, comportamento, sonolência e diurese.
- Orientar retorno e serviço de referência.
- Reforçar higiene, segurança e prevenção de acidentes conforme faixa etária.

Sinais de alerta:
- Febre persistente, dificuldade respiratória, recusa alimentar, sonolência excessiva, irritabilidade intensa, vômitos persistentes, redução de diurese, convulsão ou piora do estado geral.

Modelo base:
Criança em alta conforme avaliação/prescrição da equipe. Responsável orientado quanto a cuidados domiciliares, alimentação/hidratação, medicações prescritas, sinais de alerta e retorno. Dúvidas esclarecidas.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,criança,pediatria,responsável,febre,respiração,diurese',
    is_featured: 1
  },
  {
    id: 'alta-gestante',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'Gestante',
    title: 'Alta da gestante',
    subtitle: 'Sinais obstétricos e seguimento.',
    content: `
Quando usar:
Na alta de gestante após avaliação da equipe obstétrica e plano de seguimento.

Pontos essenciais:
- Idade gestacional, queixa principal e condição no momento da alta.
- Orientações conforme prescrição e avaliação obstétrica.
- Retorno, pré-natal, exames e serviço de referência.
- Apoio familiar e acesso ao atendimento.

Sinais de alerta:
- Sangramento, dor intensa, perda de líquido, febre, cefaleia importante, alterações visuais, edema importante, falta de ar, redução ou ausência de movimentação fetal quando aplicável, ou piora do estado geral.

Modelo base:
Gestante em alta conforme avaliação/prescrição da equipe. Orientada quanto a sinais de alerta obstétricos, retorno, seguimento de pré-natal, medicações prescritas e serviço de referência. Dúvidas esclarecidas.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,gestante,obstetrícia,pré-natal,sinais de alerta',
    is_featured: 0
  },
  {
    id: 'alta-puerpera',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'Puérpera',
    title: 'Alta da puérpera',
    subtitle: 'Puerpério, amamentação e sinais de alerta.',
    content: `
Quando usar:
Na alta de puérpera, conforme avaliação obstétrica e plano de cuidados pós-parto.

Pontos essenciais:
- Lóquios, dor, sinais de infecção e estado geral.
- Amamentação e dificuldades referidas.
- Cuidados com ferida operatória ou episiotomia, se houver.
- Medicações prescritas e retorno puerperal.
- Apoio familiar, autocuidado e sinais de alerta.

Sinais de alerta:
- Sangramento intenso, febre, secreção purulenta, dor intensa, odor fétido em lóquios, sinais de mastite, falta de ar, cefaleia importante, alterações visuais ou piora do estado geral.

Modelo base:
Puérpera em alta conforme avaliação/prescrição da equipe. Orientada quanto a lóquios, dor, sinais de infecção, amamentação, cuidados com ferida se houver, medicações prescritas e retorno puerperal.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,puérpera,puerpério,amamentação,lóquios,ferida operatória',
    is_featured: 1
  },
  {
    id: 'alta-rn',
    type: 'alta',
    category_id: 'altas',
    patient_profile: 'RN',
    title: 'Alta do RN',
    subtitle: 'Amamentação, eliminações, icterícia e coto.',
    content: `
Quando usar:
Na alta do recém-nascido, orientando responsáveis conforme avaliação da equipe.

Pontos essenciais:
- Amamentação e pega/sucção conforme avaliação.
- Diurese e evacuação.
- Icterícia, coloração e comportamento.
- Temperatura, sinais respiratórios e estado geral.
- Coto umbilical, higiene e retorno.
- Testes, triagens e consultas programadas.
- Orientação aos responsáveis e validação de compreensão.

Sinais de alerta:
- Febre ou hipotermia, dificuldade respiratória, gemência, cianose, recusa alimentar, sonolência excessiva, icterícia intensa, ausência de diurese, vômitos biliosos, convulsão ou piora do estado geral.

Modelo base:
RN em alta conforme avaliação/prescrição da equipe. Responsáveis orientados quanto a amamentação, diurese/evacuação, coto umbilical, sinais de alerta, retorno, triagens/testes e serviço de referência.

Referências:
${references}

Observações:
${educationalNotice}`,
    tags: 'alta,RN,recém-nascido,amamentação,icterícia,coto umbilical,triagens',
    is_featured: 1
  }
];
