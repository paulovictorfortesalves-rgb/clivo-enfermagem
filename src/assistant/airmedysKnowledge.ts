export type AirmedysResource = {
  aliases: string[];
  path: string;
  purpose: string;
  title: string;
};

export type AirmedysArea = {
  aliases: string[];
  function: string;
  name: string;
  resources?: AirmedysResource[];
};

export const AIRMEDYS_APP_KNOWLEDGE = {
  appName: 'Clivo Enfermagem',
  assistantName: 'Airmedys',
  purpose:
    'Aplicativo educacional de consulta rapida para estudantes, estagiarios e profissionais de enfermagem, com foco em estagio, plantao, registros, calculadoras, escalas, admissoes, altas, anotacoes, procedimentos, medicamentos e protocolos.',
  mandatoryNotice:
    'O app e educacional e nao substitui avaliacao profissional, protocolo institucional, prescricao medica, Processo de Enfermagem realizado por profissional habilitado ou conduta da equipe responsavel.',
  areas: [
    {
      aliases: ['inicio', 'home'],
      function:
        'Tela principal com acesso rapido, recentes, areas principais, Airmedys flutuante e bottom bar.',
      name: 'Home/Inicio'
    },
    {
      aliases: ['areas', 'lista de areas'],
      function: 'Lista geral das areas praticas do app.',
      name: 'Areas'
    },
    {
      aliases: ['buscar', 'busca', 'pesquisa'],
      function:
        'Busca global offline/local por conteudos, modelos, calculadoras, escalas e recursos do app.',
      name: 'Buscar'
    },
    {
      aliases: ['favoritos', 'salvos'],
      function: 'Conteudos salvos pelo usuario para acesso rapido.',
      name: 'Favoritos'
    },
    {
      aliases: ['mais', 'perfis'],
      function: 'Mostra apenas areas disponiveis e perfis de paciente.',
      name: 'Mais'
    },
    {
      aliases: ['configuracoes', 'configuracao', 'ia', 'offline', 'termos'],
      function:
        'Agrupa configuracoes de IA, sobre o app, modo offline, politica de conteudo, termos de uso, versao do app e recursos futuros.',
      name: 'Configuracoes',
      resources: [
        resource(
          'Configuracoes de IA',
          'Configuracoes > Configuracoes de IA',
          'Configura conexao e provedores de IA em 3 abas: Conexao (status e testes), Provedores (lista de modelos/APIs) e + Novo (cadastro de provedor customizado).',
          ['provedores', 'provedor', 'gemini', 'openai', 'claude', 'groq', 'customizado', 'novo provedor']
        ),
        resource(
          'Ajustes Gerais e Termos',
          'Configuracoes',
          'Modo offline, Politica de conteudo, Termos de uso e versao do aplicativo.',
          ['termos', 'politica', 'versao', 'offline', 'sobre']
        )
      ]
    },
    {
      aliases: ['airmedys', 'assistente', 'chat'],
      function: 'Assistente educacional do app em chat flutuante/modal na Home.',
      name: 'Airmedys'
    },
    {
      aliases: ['emergencia', 'rcp', 'parada', 'ecg'],
      function:
        'Area de acesso rapido para controle de RCP, cronometro, registros rapidos, atalhos criticos e linha do tempo.',
      name: 'Emergencia/RCP',
      resources: [
        resource(
          'Cronometro e Ciclos de RCP',
          'Emergencia/RCP',
          'Controla o tempo de parada cardiorrespiratoria com ciclos de 120s (2 min), alertas visuais e sonoros nos ultimos 10s.',
          ['cronometro', 'ciclo', 'ciclos', 'alerta']
        ),
        resource(
          'Metronomo de RCP',
          'Emergencia/RCP',
          'Bate e pisca a 110 BPM para auxiliar no ritmo correto das compressoes toracicas recomendadas (100 a 120/min).',
          ['metronomo', 'ritmo', 'batida', 'bpm', 'compressoes']
        ),
        resource(
          'Registro Rapido de Intervencoes',
          'Emergencia/RCP',
          'Botoes rapidos para registrar Choque Aplicado, Adrenalina (1mg EV/IO), Amiodarona (300mg ou 150mg) e Via Aerea avancada (IOT/Tubo).',
          ['choque', 'adrenalina', 'amiodarona', 'via aerea', 'iot', 'tubo']
        ),
        resource(
          'Relatorio e Historico de RCP',
          'Emergencia/RCP',
          'Historico cronologico de eventos registrados com opcao de copiar o relatorio estruturado para o clipboard.',
          ['historico', 'relatorio', 'copiar', 'clipboard', 'logs']
        ),
        resource(
          'Atalhos Rapidos de Emergencia',
          'Emergencia/RCP',
          'Acesso rapido a Glasgow, PAM, Gotejamento, Medicamentos e Protocolos integrados.',
          ['glasgow', 'pam', 'gotejamento', 'atalho', 'atalhos']
        )
      ]
    },
    {
      aliases: ['evolucao', 'evolucoes', 'evoluir'],
      function:
        'Modelos e geradores de evolucao de enfermagem por contexto e perfil.',
      name: 'Evolucoes',
      resources: [
        resource(
          'Evolucao clinica/cirurgica',
          'Evolucoes > Evolucao Clinica Medica e Cirurgica',
          'Modelo e gerador para enfermarias gerais.',
          ['clinica', 'cirurgica', 'adulto']
        ),
        resource(
          'Evolucao UTI/paciente critico',
          'Evolucoes > Evolucao de Paciente Critico (UTI)',
          'Modelo estruturado para parametros intensivos.',
          ['uti', 'critico', 'paciente critico']
        ),
        resource(
          'Evolucao pediatrica',
          'Evolucoes > Evolucao Pediatrica',
          'Registro com comportamento, interacao e seguranca.',
          ['crianca', 'pediatrica', 'pediatria']
        ),
        resource(
          'Evolucao RN',
          'Evolucoes > Evolucao diaria do RN',
          'Registro de RN com respiracao, alimentacao, eliminacoes e coto.',
          ['rn', 'recem nascido', 'neonato']
        ),
        resource(
          'Evolucao gestante',
          'Evolucoes > Evolucao diaria da gestante',
          'Acompanhamento de gestante internada.',
          ['gestante', 'gravida']
        ),
        resource(
          'Evolucao puerpera',
          'Evolucoes > Evolucao diaria da puerpera',
          'Puerperio, loquios, amamentacao e feridas.',
          ['puerpera', 'puerperio', 'pos parto']
        ),
        resource(
          'Evolucao idoso',
          'Evolucoes > Evolucao diaria do idoso',
          'Funcionalidade, queda, pele, mobilidade e seguranca.',
          ['idoso', 'geriatria']
        )
      ]
    },
    {
      aliases: ['admissao', 'admissoes', 'admitir'],
      function:
        'Checklist, anamnese, exame fisico, riscos, modelos e gerador de admissao.',
      name: 'Admissoes',
      resources: [
        resource(
          'Checklist de admissao',
          'Admissoes > Checklist de admissao',
          'Conferencia inicial do paciente.',
          ['checklist']
        ),
        resource(
          'Anamnese de enfermagem',
          'Admissoes > Anamnese de enfermagem',
          'Historico, queixas e antecedentes.',
          ['anamnese']
        ),
        resource(
          'Exame fisico inicial',
          'Admissoes > Exame fisico inicial',
          'Avaliacao cefalocaudal e achados.',
          ['exame fisico']
        ),
        resource(
          'Sinais vitais e dor',
          'Admissoes > Sinais vitais e dor',
          'Parametros iniciais e escala de dor.',
          ['sinais vitais', 'dor', 'pa', 'fc']
        ),
        resource(
          'Alergias e medicamentos',
          'Admissoes > Alergias e medicamentos',
          'Uso continuo e conciliacao medicamentosa.',
          ['alergia', 'medicamento', 'conciliacao']
        ),
        resource(
          'Risco de queda',
          'Admissoes > Risco de queda',
          'Triagem e prevencao de eventos.',
          ['queda', 'morse']
        ),
        resource(
          'Risco de lesao por pressao',
          'Admissoes > Risco de lesao por pressao',
          'Pele, mobilidade e prevencao.',
          ['lpp', 'lesao por pressao', 'braden']
        ),
        resource(
          'Dispositivos e acessos',
          'Admissoes > Dispositivos e acessos',
          'Sondas, drenos, cateteres e AVP.',
          ['dispositivo', 'acesso', 'avp', 'sonda']
        ),
        resource(
          'Modelo de admissao',
          'Admissoes > Modelo de admissao',
          'Registro tecnico de enfermagem.',
          ['modelo', 'registro']
        ),
        resource(
          'Admissao do idoso',
          'Admissoes > Admissoes por perfil > Idoso',
          'Admissao com foco em queda, pele, cognicao e polifarmacia.',
          ['idoso', 'geriatria']
        )
      ]
    },
    {
      aliases: ['alta', 'altas', 'saida'],
      function:
        'Checklist de alta, orientacoes, revisao medicamentosa, retornos, sinais de alerta, modelos e gerador.',
      name: 'Altas',
      resources: [
        resource(
          'Checklist de alta segura',
          'Altas > Checklist de alta segura',
          'Conferencia antes da saida do paciente.',
          ['checklist']
        ),
        resource(
          'Orientacoes ao paciente/cuidador',
          'Altas > Orientacoes ao paciente',
          'Cuidados, sinais de alerta e rotina em casa.',
          ['orientacao', 'cuidador', 'familia']
        ),
        resource(
          'Revisao medicamentosa',
          'Altas > Revisao medicamentosa',
          'Medicamentos, horarios, alteracoes e riscos.',
          ['medicamento', 'medicacao']
        ),
        resource(
          'Retornos e encaminhamentos',
          'Altas > Retornos e encaminhamentos',
          'Consultas, UBS, ambulatorio e exames.',
          ['retorno', 'encaminhamento']
        ),
        resource(
          'Feridas e dispositivos',
          'Altas > Feridas e dispositivos',
          'Curativos, sondas, drenos e cateteres.',
          ['ferida', 'curativo', 'dispositivo']
        ),
        resource(
          'Sinais de alerta pos-alta',
          'Altas > Sinais de alerta pos-alta',
          'Quando orientar retorno imediato.',
          ['alerta']
        ),
        resource(
          'Modelo de evolucao de alta',
          'Altas > Modelo de evolucao de alta',
          'Registro tecnico em enfermagem.',
          ['modelo', 'registro']
        ),
        resource(
          'Alta do RN',
          'Altas > Altas por perfil > Alta do RN',
          'Amamentacao, ictericia, coto e sinais de alerta.',
          ['rn', 'recem nascido']
        )
      ]
    },
    {
      aliases: ['anotacao', 'anotacoes', 'registro pontual'],
      function:
        'Checklist, anotacao x evolucao, modelos por situacao, perfis e gerador de anotacao.',
      name: 'Anotacoes',
      resources: [
        resource(
          'Checklist de anotacao segura',
          'Anotacoes > Checklist de anotacao segura',
          'Conferencia antes de registrar.',
          ['checklist']
        ),
        resource(
          'Anotacao x Evolucao',
          'Anotacoes > Anotacao x Evolucao',
          'Diferenca pratica entre registro pontual e evolucao.',
          ['evolucao', 'diferenca']
        ),
        resource(
          'Sinais vitais',
          'Anotacoes > Sinais vitais',
          'Registro de parametros e alteracoes.',
          ['sinais vitais', 'pa', 'fc', 'spo2']
        ),
        resource(
          'Medicacao administrada',
          'Anotacoes > Medicacao administrada',
          'Horario, via, dose e resposta.',
          ['medicacao', 'medicamento']
        ),
        resource(
          'Procedimentos realizados',
          'Anotacoes > Procedimentos realizados',
          'Tecnica, local e resposta.',
          ['procedimento']
        ),
        resource(
          'Intercorrencias',
          'Anotacoes > Intercorrencias',
          'Eventos, condutas e comunicacao.',
          ['intercorrencia']
        ),
        resource(
          'Eliminacoes',
          'Anotacoes > Eliminacoes',
          'Diurese, evacuacao, aspecto e volume.',
          ['diurese', 'evacuacao', 'vomito']
        ),
        resource(
          'Curativos e feridas',
          'Anotacoes > Curativos e feridas',
          'Aspecto, troca e orientacoes.',
          ['curativo', 'ferida']
        ),
        resource(
          'Dispositivos e acessos',
          'Anotacoes > Dispositivos e acessos',
          'Sondas, cateteres, drenos e AVP.',
          ['dispositivo', 'acesso', 'avp']
        ),
        resource(
          'Orientacoes ao paciente',
          'Anotacoes > Orientacoes ao paciente',
          'Educacao, duvidas e compreensao.',
          ['orientacao', 'familia']
        ),
        resource(
          'Passagem de plantao',
          'Anotacoes > Passagem de plantao',
          'Comunicacao segura entre equipes.',
          ['passagem', 'plantao', 'sbar']
        )
      ]
    },
    {
      aliases: ['calculadora', 'calculadoras', 'calcular', 'calculo'],
      function:
        'Calculos clinicos educacionais: gotejamento, dose, IMC, renal, obstetrico, pediatrico, queimadura e criticos.',
      name: 'Calculadoras',
      resources: [
        resource(
          'Gotejamento/macrogotas',
          'Calculadoras > Gotejamento/macrogotas',
          'Calcula gotas por minuto com volume, tempo e fator de gotas.',
          ['gotejamento', 'macrogotas', 'gotas']
        ),
        resource(
          'Microgotejamento',
          'Calculadoras > Microgotejamento',
          'Calcula microgotas por minuto.',
          ['microgotas', 'microgotejamento']
        ),
        resource(
          'Dose por peso',
          'Calculadoras > Dose por peso',
          'Calcula dose conforme peso e prescricao.',
          ['dose por peso', 'mg kg']
        ),
        resource(
          'Diluicao por regra de tres',
          'Calculadoras > Diluicao por regra de tres',
          'Ajuda em calculos proporcionais de diluicao.',
          ['diluicao', 'regra de tres']
        ),
        resource('IMC', 'Calculadoras > IMC', 'Indice de massa corporal.', ['imc']),
        resource(
          'Peso ideal',
          'Calculadoras > Peso ideal',
          'Estimativa educacional de peso ideal.',
          ['peso ideal']
        ),
        resource(
          'Superficie corporal',
          'Calculadoras > Superficie corporal',
          'Estimativa de superficie corporal.',
          ['superficie corporal', 'sc']
        ),
        resource(
          'Clearance de creatinina',
          'Calculadoras > Clearance de creatinina',
          'Estimativa de funcao renal.',
          ['clearance', 'creatinina']
        ),
        resource(
          'Balanco hidrico',
          'Calculadoras > Balanco hidrico',
          'Soma entradas e saidas.',
          ['balanco hidrico']
        ),
        resource(
          'Idade gestacional por DUM',
          'Calculadoras > Idade gestacional por DUM',
          'Calcula IG pela DUM.',
          ['dum', 'idade gestacional']
        ),
        resource(
          'DPP/regra de Naegele',
          'Calculadoras > DPP/regra de Naegele',
          'Estima data provavel do parto.',
          ['dpp', 'naegele']
        ),
        resource(
          'Holliday-Segar',
          'Calculadoras > Holliday-Segar',
          'Calculo hidrico pediatrico.',
          ['holliday', 'segar']
        ),
        resource(
          'Formula de Parkland',
          'Calculadoras > Formula de Parkland',
          'Reposicao em queimaduras como apoio educacional.',
          ['parkland', 'queimadura']
        ),
        resource('PAM', 'Calculadoras > PAM', 'Pressao arterial media.', ['pam']),
        resource(
          'Relacao PaO2/FiO2',
          'Calculadoras > Relacao PaO2/FiO2',
          'Avaliacao de oxigenacao.',
          ['pao2', 'fio2', 'pf']
        ),
        resource(
          'Shock index',
          'Calculadoras > Shock index',
          'Relacao FC/PAS como apoio de triagem.',
          ['shock index', 'choque']
        )
      ]
    },
    {
      aliases: ['escala', 'escalas', 'glasgow', 'braden'],
      function:
        'Escalas clinicas e avaliacoes com criterios, aplicacao e interpretacao quando disponiveis no conteudo local.',
      name: 'Escalas',
      resources: [
        resource(
          'Glasgow',
          'Escalas > Glasgow',
          'Abertura ocular, resposta verbal e resposta motora.',
          ['glasgow']
        ),
        resource(
          'Braden',
          'Escalas > Braden',
          'Risco de lesao por pressao.',
          ['braden', 'lpp']
        ),
        resource(
          'Morse',
          'Escalas > Morse',
          'Risco de quedas em adultos hospitalizados.',
          ['morse', 'queda']
        )
      ]
    },
    {
      aliases: ['procedimento', 'procedimentos'],
      function:
        'Passo a passo educacional, preparo, execucao, cuidados e observacoes conforme protocolo institucional.',
      name: 'Procedimentos',
      resources: [
        resource(
          'Administracao intramuscular',
          'Procedimentos > Administracao intramuscular',
          'Preparo, escolha do local e seguranca.',
          ['intramuscular', 'im']
        )
      ]
    },
    {
      aliases: ['medicamento', 'medicamentos', 'remedio', 'nesina', 'nesina met'],
      function:
        'Consulta educacional sobre cuidados de enfermagem, preparo, administracao e sinais de alerta; nao prescreve.',
      name: 'Medicamentos',
      resources: [
        resource(
          'Diluicao de medicamentos',
          'Medicamentos > Diluicao de medicamentos',
          'Checklist seguro antes de preparar e administrar medicamentos.',
          ['diluicao', 'diluir']
        ),
        resource(
          'Dipirona',
          'Medicamentos > Dipirona',
          'Monografia de Dipirona (Novalgina, Anador). Analgesico e antitermico, vias VO/EV/IM. Risco de hipotensao em EV rapido.',
          ['dipirona', 'novalgina', 'anador', 'dipimed', 'febre', 'dor']
        ),
        resource(
          'Paracetamol',
          'Medicamentos > Paracetamol',
          'Monografia de Paracetamol (Tylenol, Dorico). Analgesico e antitermico, vias VO/EV. Alto risco de hepatotoxicidade em doses elevadas.',
          ['paracetamol', 'tylenol', 'dorico', 'hepatotoxicidade', 'febre', 'dor']
        ),
        resource(
          'Ibuprofeno',
          'Medicamentos > Ibuprofeno',
          'Monografia de Ibuprofeno (Advil, Alivium, Buscofem). Anti-inflamatorio nao esteroidal (AINE), via VO. Cuidados com risco gastrico e renal.',
          ['ibuprofeno', 'advil', 'alivium', 'buscofem', 'aine', 'anti-inflamatorio']
        ),
        resource(
          'Tramadol',
          'Medicamentos > Tramadol',
          'Monografia de Tramadol (Tramal, Sylador). Analgesico opioide controlado e de alto risco, vias VO/EV/IM. Risco de depressao respiratoria e sedacao.',
          ['tramadol', 'tramal', 'sylador', 'opioide', 'controlado', 'dor moderada', 'dor grave']
        ),
        resource(
          'Morfina',
          'Medicamentos > Morfina',
          'Monografia de Morfina (Dimorf). Analgesico opioide forte controlado e de alto risco, vias EV/IM/SC/VO. Requer monitoramento rigoroso de FR e sedacao.',
          ['morfina', 'dimorf', 'opioide forte', 'controlado', 'dor intensa', 'fr', 'sedacao']
        ),
        resource(
          'Ceftriaxona',
          'Medicamentos > Ceftriaxona',
          'Monografia de Ceftriaxona (Rocefin). Antibiotico cefalosporina de 3a geracao, vias EV/IM. Incompativel com diluentes contendo calcio (ex: Ringer Lactato).',
          ['ceftriaxona', 'rocefin', 'antibiotico', 'cefalosporina', 'calcio', 'ringer lactato']
        ),
        resource(
          'Cefalexina',
          'Medicamentos > Cefalexina',
          'Monografia de Cefalexina (Keflex). Antibiotico cefalosporina de 1a geracao de uso oral (VO). Usado em infeccoes de pele e urinarias.',
          ['cefalexina', 'keflex', 'antibiotico', 'cefalosporina', 'infeccao urinaria']
        ),
        resource(
          'Amoxicilina + clavulanato',
          'Medicamentos > Amoxicilina + clavulanato',
          'Monografia de Amoxicilina + Clavulanato (Clavulin, Augmentin). Antibiotico betalactamico oral (VO). Administrar com refeicoes.',
          ['amoxicilina', 'clavulato', 'clavulin', 'augmentin', 'antibiotico']
        ),
        resource(
          'Azitromicina',
          'Medicamentos > Azitromicina',
          'Monografia de Azitromicina (Zitromax, Azi). Antibiotico macrolideo, vias VO/EV. Monitorar risco de prolongamento do intervalo QT.',
          ['azitromicina', 'zitromax', 'azi', 'antibiotico', 'macrolideo', 'qt']
        ),
        resource(
          'Metronidazol',
          'Medicamentos > Metronidazol',
          'Monografia de Metronidazol (Flagyl). Antibiotico e antiprotozoario, vias VO/EV/Vaginal. Orientar abstinencia de alcool (efeito dissulfiram).',
          ['metronidazol', 'flagyl', 'antibiotico', 'dissulfiram', 'alcool']
        ),
        resource(
          'Losartana',
          'Medicamentos > Losartana',
          'Monografia de Losartana (Cozaar, Aradois). Anti-hipertensivo (ARA II) via VO. Monitorar PA, potassio e funcao renal. Contraindicada na gestacao.',
          ['losartana', 'cozaar', 'aradois', 'hipertensao', 'pressao', 'gestacao']
        ),
        resource(
          'Captopril',
          'Medicamentos > Captopril',
          'Monografia de Captopril (Capoten). Anti-hipertensivo (IECA) via VO. Efeitos adversos como tosse seca e risco de angioedema.',
          ['captopril', 'capoten', 'hipertensao', 'pressao', 'tosse', 'angioedema']
        ),
        resource(
          'Furosemida',
          'Medicamentos > Furosemida',
          'Monografia de Furosemida (Lasix). Diuretico de alca, vias VO/EV/IM. Risco de hipocalemia, desidratacao e ototoxicidade se EV rapido.',
          ['furosemida', 'lasix', 'diuretico', 'edema', 'hipocalemia', 'ototoxicidade']
        ),
        resource(
          'Insulina regular',
          'Medicamentos > Insulina regular',
          'Monografia de Insulina Regular (Humulin R, Novolin R). Antidiabetico de acao curta e alto risco, vias SC/EV. Risco critico de hipoglicemia.',
          ['insulina regular', 'humulin', 'novolin', 'glicemia', 'diabetes', 'hipoglicemia']
        ),
        resource(
          'Consulta medicamentosa educacional',
          'Medicamentos',
          'Usar junto com prescricao, bula, farmacia e protocolo institucional.',
          ['nesina', 'nesina met', 'alogliptina', 'metformina']
        )
      ]
    },
    {
      aliases: ['protocolo', 'protocolos', 'conduta'],
      function:
        'Condutas resumidas, rotinas, sinais de alerta e fluxos educacionais, sempre respeitando protocolo institucional.',
      name: 'Protocolos',
      resources: [
        resource(
          'Suporte Avancado de Vida (SAVC)',
          'Protocolos > RCP e SAVC',
          'Diretrizes da AHA/SBC para Parada Cardiorrespiratoria (PCR): compressoes de 100 a 120/min (prof. 5-6 cm), ventilacoes 30:2 ou 1 a cada 6s se via aerea avancada, Adrenalina a cada 3-5min, Amiodarona (300/150mg).',
          ['rcp', 'savc', 'aha', 'sbc', 'parada', 'cardiovascular', 'compressao', 'ventilacao']
        ),
        resource(
          'Protocolo de 5Hs e 5Ts',
          'Protocolos > Causas Reversiveis da PCR',
          'Identificacao das causas reversiveis: Hipovolemia, Hipoxia, Hidrogenio (acidose), Hipo/Hipercalemia, Hipotermia (5Hs) e Tensao no torax, Tamponamento, Toxinas, Trombose pulmonar, Trombose coronaria (5Ts).',
          ['5hs', '5ts', 'causas reversiveis', 'parada', 'pcr']
        ),
        resource(
          'Drogas Vasoativas e Sedativos',
          'Protocolos > Medicamentos Criticos',
          'Cuidados de enfermagem com Noradrenalina (monitorar PAM, preferir acesso central pelo risco de necrose/extravasamento) e monitoramento de sedacao continua (escala RASS, Midazolam, Fentanil, Propofol).',
          ['noradrenalina', 'vasoativa', 'droga vasoativa', 'sedacao', 'rass', 'fentanil', 'midazolam', 'propofol', 'extravasamento', 'acesso central', 'acesso periferico']
        ),
        resource(
          'Boas Praticas de Registro e Anotacao',
          'Protocolos > Registro Seguro',
          'Regras de anotacoes e evolucoes de enfermagem: descrever dados objetivos e observáveis em vez de termos vagos (como estavel, normal). Baseado nas normas do COFEN.',
          ['registro', 'anotacao', 'evolucao', 'cofen', 'prontuario', 'boas praticas']
        )
      ]
    }
  ] satisfies AirmedysArea[],
  patientProfiles: ['RN', 'Gestante', 'Puerpera', 'Crianca', 'Adulto', 'Idoso', 'UTI/critico']
};

export function findAirmedysResources(question: string, limit = 5) {
  const normalizedQuestion = normalizeText(question);
  const matches: Array<AirmedysResource & { areaName: string; score: number }> = [];

  for (const area of AIRMEDYS_APP_KNOWLEDGE.areas) {
    const areaScore = scoreTerms(normalizedQuestion, [area.name, ...area.aliases]);

    for (const resourceItem of area.resources ?? []) {
      const resourceScore = scoreTerms(normalizedQuestion, [
        resourceItem.title,
        resourceItem.path,
        resourceItem.purpose,
        ...resourceItem.aliases
      ]);

      const score = areaScore + resourceScore;

      if (score > 0) {
        matches.push({ ...resourceItem, areaName: area.name, score });
      }
    }

    if (areaScore > 0 && !area.resources?.length) {
      matches.push({
        aliases: area.aliases,
        areaName: area.name,
        path: area.name,
        purpose: area.function,
        score: areaScore,
        title: area.name
      });
    }
  }

  return matches.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function buildAirmedysKnowledgeContext(question?: string) {
  const matchedResources = question ? findAirmedysResources(question, 6) : [];
  const areaSummary = AIRMEDYS_APP_KNOWLEDGE.areas
    .map((area) => `${area.name}: ${area.function}`)
    .join('\n');
  const resourceSummary =
    matchedResources.length > 0
      ? matchedResources
          .map((item) => `${item.title} | Caminho: ${item.path} | Uso: ${item.purpose}`)
          .join('\n')
      : 'Nenhum recurso especifico encontrado pela busca local.';

  return [
    `App: ${AIRMEDYS_APP_KNOWLEDGE.appName}`,
    `Assistente: ${AIRMEDYS_APP_KNOWLEDGE.assistantName}`,
    `Finalidade: ${AIRMEDYS_APP_KNOWLEDGE.purpose}`,
    `Aviso obrigatorio: ${AIRMEDYS_APP_KNOWLEDGE.mandatoryNotice}`,
    '',
    'Mapa das areas:',
    areaSummary,
    '',
    'Recursos locais mais relacionados a pergunta:',
    resourceSummary
  ].join('\n');
}

function resource(
  title: string,
  path: string,
  purpose: string,
  aliases: string[]
): AirmedysResource {
  return { aliases, path, purpose, title };
}

function scoreTerms(value: string, terms: string[]) {
  return terms.reduce((score, term) => {
    const normalizedTerm = normalizeText(term);

    if (!normalizedTerm) {
      return score;
    }

    if (value.includes(normalizedTerm)) {
      return score + Math.max(1, normalizedTerm.split(/\s+/).length);
    }

    return score;
  }, 0);
}

export function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
