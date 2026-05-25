import { ClinicalItem } from '../types/content';
import { VaccinationItem, VaccinationTimelineItem, VaccinationAgeGroup } from '../types/vaccination';

// Função auxiliar para mapear VaccinationItem para ClinicalItem
function makeVaccinationItem(item: VaccinationItem): ClinicalItem {
  return {
    id: item.id,
    category_id: 'vacinacao',
    title: item.title,
    subtitle: item.summary,
    content: JSON.stringify(item),
    type: 'vacina',
    patient_profile: item.ageGroups.length > 0 ? item.ageGroups[0] : null,
    tags: item.tags.join(','),
    is_featured: item.category === 'calendario' ? 1 : 0
  };
}

const defaultTemplates = (vaccineName: string) => [
  {
    title: 'Orientação pós-vacinação',
    text: `Paciente/responsável orientado quanto à possibilidade de eventos adversos leves para a vacina ${vaccineName}, como dor local, vermelhidão, edema e febre baixa. Reforçada a importância de manter o cartão vacinal atualizado e retornar na data indicada para próximas doses.`
  },
  {
    title: 'Registro de vacina administrada',
    text: `Vacina ${vaccineName} administrada conforme calendário vacinal vigente, após conferência de identificação do paciente, imunobiológico, dose, lote, validade, via e local de aplicação. Realizado registro em cartão vacinal/sistema e orientado paciente/responsável quanto aos cuidados pós-vacinação.`
  },
  {
    title: 'Atraso vacinal',
    text: `Cartão vacinal avaliado, identificado esquema incompleto/atrasado para a vacina ${vaccineName}. Orientado paciente/responsável quanto à atualização vacinal conforme idade, histórico registrado, intervalos mínimos e calendário vigente.`
  }
];

const rawVaccinationData: VaccinationItem[] = [
  // ── CALENDÁRIOS ──
  {
    id: 'cal-crianca',
    title: 'Calendário Vacinal da Criança',
    category: 'calendario',
    ageGroups: ['crianca'],
    summary: 'Esquema de imunização completo recomendado para crianças de 0 a 10 anos.',
    schedule: 'Ao nascer (BCG, HepB), 2 meses (Penta, VIP, Pneumo 10, Rota), 3 meses (Meningo C), 4 meses (reforços), 5 meses (Meningo C reforço), 6 meses (Penta, VIP), 9 meses (Febre Amarela), 12 meses (Tríplice Viral, Pneumo 10, Meningo C), 15 meses (DTP, VOP, Tetra Viral, HepA), 4 anos (DTP, VOP, Febre Amarela, Varicela).',
    doses: 'Variado conforme imunobiológico.',
    nursingCare: [
      'Acolher e avaliar o cartão vacinal.',
      'Orientar pais sobre reações comuns como febre baixa e dor local.',
      'Registrar adequadamente no cartão físico e prontuário eletrônico (SI-PNI).'
    ],
    tags: ['calendario', 'criança', 'pni', 'pediatria', 'prevenção'],
    copyTemplates: defaultTemplates('Calendário Criança')
  },
  {
    id: 'cal-adolescente',
    title: 'Calendário Vacinal do Adolescente',
    category: 'calendario',
    ageGroups: ['adolescente'],
    summary: 'Calendário de vacinação para atualização e reforços em adolescentes de 11 a 19 anos.',
    schedule: 'HPV (dose única), Meningocócica ACWY (reforço aos 11-12 anos), dT (reforço a cada 10 anos), Febre Amarela (se sem histórico), Hepatite B e Tríplice Viral (atualização de esquema).',
    doses: 'Conforme histórico vacinal anterior.',
    nursingCare: [
      'Aproveitar a oportunidade para atualizar esquemas atrasados da infância.',
      'Esclarecer dúvidas sobre a vacina HPV e quebrar mitos e tabus com o adolescente/família.',
      'Garantir privacidade e consentimento no atendimento.'
    ],
    tags: ['calendario', 'adolescente', 'hpv', 'meningocócica', 'reforço'],
    copyTemplates: defaultTemplates('Calendário Adolescente')
  },
  {
    id: 'cal-adulto',
    title: 'Calendário Vacinal do Adulto',
    category: 'calendario',
    ageGroups: ['adulto'],
    summary: 'Esquema vacinal básico recomendado para adultos de 20 a 59 anos.',
    schedule: 'Hepatite B (3 doses se não vacinado), dT (reforço a cada 10 anos), Tríplice Viral (2 doses de 20 a 29 anos, 1 dose de 30 a 59 anos), Febre Amarela (dose única se sem histórico).',
    doses: 'Atualização e reforços periódicos.',
    nursingCare: [
      'Avaliar ocupação laboral e condições crônicas de saúde.',
      'Orientar sobre a importância de manter a vacina contra tétano atualizada a cada 10 anos.',
      'Registrar todas as doses administradas no prontuário.'
    ],
    tags: ['calendario', 'adulto', 'tétano', 'hepatite', 'tríplice'],
    copyTemplates: defaultTemplates('Calendário Adulto')
  },
  {
    id: 'cal-idoso',
    title: 'Calendário Vacinal do Idoso',
    category: 'calendario',
    ageGroups: ['idoso'],
    summary: 'Esquema vacinal voltado para a saúde e proteção da população com 60 anos ou mais.',
    schedule: 'Influenza (anual nas campanhas), dT (reforço a cada 10 anos), Hepatite B (3 doses se sem comprovação), Pneumocócica 23-valente (restrito a idosos acamados ou com comorbidades).',
    doses: 'Anuais (Influenza) e reforços a cada 10 anos (dT).',
    nursingCare: [
      'Orientar sobre a proteção vacinal contra pneumonia e complicações graves da gripe.',
      'Avaliar fragilidade física ao injetar pela via intramuscular.',
      'Garantir orientações claras sobre reações locais benignas.'
    ],
    tags: ['calendario', 'idoso', 'geriatria', 'gripe', 'pneumocócica'],
    copyTemplates: defaultTemplates('Calendário Idoso')
  },
  {
    id: 'cal-gestante',
    title: 'Calendário Vacinal da Gestante',
    category: 'calendario',
    ageGroups: ['gestante'],
    summary: 'Esquema seguro e essencial para proteção da gestante e transferência de anticorpos ao feto.',
    schedule: 'dTpa (a partir da 20ª semana de gestação a cada gravidez), Hepatite B (3 doses se não vacinada), Influenza (anual, em qualquer período gestacional), Covid-19.',
    doses: 'Dose única de dTpa a cada gestação.',
    nursingCare: [
      'Explicar o benefício da dTpa na prevenção do coqueluche neonatal.',
      'Contraindicar vacinas de vírus vivos atenuados (ex: Tríplice Viral e Febre Amarela - salvo alto risco).',
      'Registrar a IG (idade gestacional) no momento da aplicação.'
    ],
    tags: ['calendario', 'gestante', 'pré-natal', 'obstetrícia', 'coqueluche'],
    copyTemplates: defaultTemplates('Calendário Gestante')
  },

  // ── VACINAS ──
  {
    id: 'vac-bcg',
    title: 'BCG',
    subtitle: 'Ao nascer • Dose única',
    category: 'vacina',
    ageGroups: ['ao-nascer', 'crianca'],
    summary: 'Previne as formas graves de tuberculose (miliar e meníngea).',
    prevents: ['Tuberculose militar', 'Tuberculose meníngea'],
    schedule: 'Dose única ao nascer, preferencialmente ainda na maternidade.',
    doses: 'Dose única.',
    route: 'Via intradérmica (ID).',
    administrationSite: 'Região deltoide direita.',
    contraindications: [
      'Imunodeficiência grave, uso de imunossupressores, infecção pelo HIV sintomática ou reação grave prévia, conforme avaliação clínica.'
    ],
    importantNotes: [
      'Produz cicatriz característica.',
      'Não é necessário reforço na rotina.',
      'Pode ser aplicada em recém-nascidos com peso adequado conforme norma vigente.',
      'Avaliar recomendações específicas para prematuros e imunossuprimidos.'
    ],
    nursingCare: [
      'Conferir identificação do paciente.',
      'Avaliar cartão vacinal.',
      'Conferir vacina, lote, validade, dose, via e local.',
      'Higienizar as mãos.',
      'Preparar o imunobiológico conforme orientação técnica.',
      'Registrar no cartão e sistema.',
      'Orientar responsável sobre evolução local esperada.',
      'Informar sinais de alerta.'
    ],
    commonAdverseEvents: [
      'Dor local',
      'Hiperemia',
      'Edema',
      'Febre baixa, quando aplicável',
      'Reações locais esperadas',
      'Sinais de alerta que exigem avaliação'
    ],
    delayedScheduleGuidance: 'Em caso de atraso ou ausência de registro, avaliar idade atual, histórico vacinal e recomendações do calendário vigente. Não reiniciar esquemas sem necessidade quando houver doses válidas registradas.',
    tags: ['bcg', 'tuberculose', 'criança', 'obrigatória', 'imunobiológico'],
    copyTemplates: defaultTemplates('BCG')
  },
  {
    id: 'vac-hepb',
    title: 'Hepatite B',
    subtitle: 'Ao nascer • 3 doses',
    category: 'vacina',
    ageGroups: ['ao-nascer', 'crianca', 'adolescente', 'adulto', 'idoso', 'gestante', 'profissional-saude'],
    summary: 'Previne a hepatite causada pelo vírus B e suas complicações (cirrose e câncer hepático).',
    prevents: ['Hepatite B', 'Cirrose hepática', 'Carcinoma hepatocelular'],
    schedule: 'Ao nascer (primeiras 12h de vida). Para crianças, faz parte da Pentavalente aos 2, 4 e 6 meses. Para adultos não vacinados, esquema de 3 doses (0, 1 e 6 meses).',
    doses: '3 doses.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Vasto lateral da coxa (lactentes) ou Deltoide (crianças maiores e adultos).',
    nursingCare: [
      'Confirmar se a primeira dose foi feita logo ao nascer.',
      'Verificar histórico vacinal anterior para evitar duplicidade de doses.',
      'Orientar sobre dor local leve.'
    ],
    commonAdverseEvents: ['Dor local', 'Vermelhidão', 'Febre baixa nas primeiras 24 horas'],
    contraindications: ['Hipersensibilidade ou anafilaxia a componentes de doses anteriores.'],
    tags: ['hepatite b', 'hepb', 'criança', 'obrigatória', 'imunobiológico'],
    copyTemplates: defaultTemplates('Hepatite B')
  },
  {
    id: 'vac-penta',
    title: 'Pentavalente',
    subtitle: '2, 4 e 6 meses • 3 doses',
    category: 'vacina',
    ageGroups: ['2-meses', '4-meses', '6-meses', 'crianca'],
    summary: 'Vacina combinada que protege contra difteria, tétano, coqueluche, hepatite B e infecções causadas por Haemophilus influenzae tipo b.',
    prevents: ['Difteria', 'Tétano', 'Coqueluche', 'Hepatite B', 'Infecções por Hib'],
    schedule: 'Aos 2, 4 e 6 meses de idade.',
    doses: '3 doses (0,5 mL por dose).',
    route: 'Intramuscular profunda (IM).',
    administrationSite: 'Vasto lateral da coxa.',
    nursingCare: [
      'Garantir aplicação profunda para evitar reações locais intensas.',
      'Orientar compressa fria no local nas primeiras horas se houver dor ou edema.',
      'Explicar que febre moderada e irritabilidade são reações comuns.'
    ],
    commonAdverseEvents: ['Febre', 'Irritabilidade', 'Dor, calor e vermelhidão local', 'Nódulo subcutâneo.'],
    contraindications: ['Encefalopatia nos sete dias seguintes a uma dose anterior contendo componente pertussis.'],
    tags: ['pentavalente', 'coqueluche', 'tétano', 'difteria', 'hepb', 'hib', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Pentavalente')
  },
  {
    id: 'vac-vip',
    title: 'Poliomielite VIP',
    subtitle: '2, 4 e 6 meses • 3 doses',
    category: 'vacina',
    ageGroups: ['2-meses', '4-meses', '6-meses', 'crianca'],
    summary: 'Vacina injetável inativada contra os três sorotipos de vírus da poliomielite.',
    prevents: ['Poliomielite (paralisia infantil)'],
    schedule: 'Aos 2, 4 e 6 meses de idade.',
    doses: '3 doses (0,5 mL por dose).',
    route: 'Intramuscular (IM) ou Subcutânea (SC).',
    administrationSite: 'Vasto lateral da coxa.',
    nursingCare: [
      'Diferenciar claramente da vacina oral (VOP).',
      'Manter a vacina em temperatura adequada de +2°C a +8°C.'
    ],
    commonAdverseEvents: ['Dor leve no local', 'Febre baixa transitória'],
    contraindications: ['Anafilaxia comprovada à dose anterior ou aos excipientes (neomicina, estreptomicina).'],
    tags: ['vip', 'poliomielite', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Poliomielite VIP')
  },
  {
    id: 'vac-vop',
    title: 'Poliomielite VOP',
    subtitle: '15 meses e 4 anos • Reforços',
    category: 'vacina',
    ageGroups: ['15-meses', '4-anos', 'crianca'],
    summary: 'Vacina oral atenuada para reforço no esquema de prevenção contra a paralisia infantil.',
    prevents: ['Poliomielite (paralisia infantil)'],
    schedule: 'Reforços aos 15 meses e 4 anos de idade.',
    doses: '2 gotas por via oral.',
    route: 'Oral (VO).',
    administrationSite: 'Boca.',
    nursingCare: [
      'Administrar na boca do lactente, evitando tocar a mucosa com o conta-gotas.',
      'Se a criança cuspir ou vomitar imediatamente após a administração, repetir a dose apenas uma vez.'
    ],
    commonAdverseEvents: ['Raramente há reações. Sintomas gastrintestinais leves ocorrem em poucos casos.'],
    contraindications: ['Crianças imunodeprimidas ou convivendo com pessoas com imunodeficiência severa (usar VIP nesses casos).'],
    tags: ['vop', 'poliomielite', 'criança', 'obrigatória', 'reforço'],
    copyTemplates: defaultTemplates('Poliomielite VOP')
  },
  {
    id: 'vac-pneumo10',
    title: 'Pneumocócica 10-valente',
    subtitle: '2, 4 e 12 meses • 3 doses',
    category: 'vacina',
    ageGroups: ['2-meses', '4-meses', '12-meses', 'crianca'],
    summary: 'Protege contra infecções invasivas e otite média causadas por Streptococcus pneumoniae.',
    prevents: ['Meningite pneumocócica', 'Pneumonia', 'Otite média aguda'],
    schedule: 'Aos 2 e 4 meses, com reforço aos 12 meses de idade.',
    doses: '3 doses.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Vasto lateral da coxa.',
    nursingCare: [
      'Garantir a aplicação na musculatura adequada.',
      'Orientar os responsáveis que dor local é esperada.'
    ],
    commonAdverseEvents: ['Dor e edema local', 'Febre', 'Irritabilidade', 'Perda temporária de apetite.'],
    contraindications: ['Anafilaxia a componentes da vacina.'],
    tags: ['pneumo10', 'pneumococo', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Pneumocócica 10-valente')
  },
  {
    id: 'vac-rotavirus',
    title: 'Rotavírus',
    subtitle: '2 e 4 meses • 2 doses',
    category: 'vacina',
    ageGroups: ['2-meses', '4-meses', 'crianca'],
    summary: 'Previne gastrenterites graves causadas por Rotavírus.',
    prevents: ['Diarreia grave', 'Vômitos por Rotavírus'],
    schedule: '1ª dose aos 2 meses (limite até 3 meses e 15 dias); 2ª dose aos 4 meses (limite até 7 meses e 29 dias).',
    doses: '2 doses.',
    route: 'Oral (VO).',
    administrationSite: 'Boca.',
    nursingCare: [
      'ATENÇÃO RIGOROSA AOS LIMITES DE IDADE. Não administrar após os limites máximos.',
      'Não repetir a dose se a criança cuspir ou vomitar.',
      'Orientar lavagem rigorosa das mãos pós-troca de fralda por até 14 dias.'
    ],
    commonAdverseEvents: ['Irritabilidade', 'Diarreia leve ou vômitos ocasionais.'],
    contraindications: ['Crianças com malformação congênita do trato digestivo ou histórico de intussuscepção intestinal.'],
    tags: ['rotavírus', 'diarreia', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Rotavírus')
  },
  {
    id: 'vac-meningoc',
    title: 'Meningocócica C',
    subtitle: '3 e 5 meses + reforço',
    category: 'vacina',
    ageGroups: ['3-meses', '5-meses', '12-meses', 'crianca'],
    summary: 'Protege contra a doença meningocócica invasiva causada pelo sorogrupo C.',
    prevents: ['Meningite meningocócica C', 'Meningococcemia'],
    schedule: 'Aos 3 e 5 meses, com reforço aos 12 meses de idade.',
    doses: '3 doses.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Vasto lateral da coxa.',
    nursingCare: [
      'Verificar histórico vacinal e dose correspondente.',
      'Orientar os responsáveis que dor local é comum.'
    ],
    commonAdverseEvents: ['Dor local', 'Febre moderada', 'Irritabilidade.'],
    contraindications: ['Hipersensibilidade a componentes da vacina.'],
    tags: ['meningocócica', 'meningo c', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Meningocócica C')
  },
  {
    id: 'vac-meningoacwy',
    title: 'Meningocócica ACWY',
    subtitle: '11 a 12 anos • Reforço',
    category: 'vacina',
    ageGroups: ['adolescente'],
    summary: 'Protege contra a doença meningocócica causada pelos sorogrupos A, C, W e Y.',
    prevents: ['Meningite meningocócica ACWY', 'Meningococcemia'],
    schedule: 'Dose única ou reforço para adolescentes de 11 e 12 anos.',
    doses: 'Dose única.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Verificar histórico de Meningo C na infância.',
      'Orientar sobre possíveis dores musculares no braço aplicado.'
    ],
    commonAdverseEvents: ['Dor local', 'Cefaleia', 'Mialgia e fadiga transitória.'],
    contraindications: ['Hipersensibilidade a componentes da vacina.'],
    tags: ['meningocócica', 'meningo acwy', 'adolescente', 'reforço'],
    copyTemplates: defaultTemplates('Meningocócica ACWY')
  },
  {
    id: 'vac-amarela',
    title: 'Febre Amarela',
    subtitle: '9 meses + reforço',
    category: 'vacina',
    ageGroups: ['9-meses', '4-anos', 'crianca', 'adolescente', 'adulto', 'idoso', 'gestante'],
    summary: 'Vacina de vírus vivo atenuado contra a febre amarela.',
    prevents: ['Febre amarela'],
    schedule: 'Aos 9 meses, com reforço aos 4 anos. Para adultos sem histórico, dose única.',
    doses: 'Esquema de infância com 2 doses; adultos com dose única (0,5 mL).',
    route: 'Subcutânea (SC).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Checar se o paciente usa imunossupressores (vírus vivo atenuado).',
      'Idosos (>60 anos) requerem avaliação médica rigorosa do risco/benefício.',
      'Intervalo mínimo de 30 dias com vacina Tríplice ou Tetra Viral em < 2 anos.'
    ],
    commonAdverseEvents: ['Cefaleia', 'Mialgia', 'Febre baixa após 5 a 10 dias de aplicação.'],
    contraindications: ['Imunodeprimidos graves', 'Alergia grave a ovo de galinha', 'Mulheres amamentando bebês < 6 meses.'],
    tags: ['febre amarela', 'atenuada', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Febre Amarela')
  },
  {
    id: 'vac-triplice',
    title: 'Tríplice viral',
    subtitle: '12 meses + reforço',
    category: 'vacina',
    ageGroups: ['12-meses', 'crianca', 'adolescente', 'adulto', 'profissional-saude'],
    summary: 'Protege contra sarampo, caxumba e rubéola. Altamente eficaz.',
    prevents: ['Sarampo', 'Caxumba', 'Rubéola'],
    schedule: 'Aos 12 meses, completando com a Tetra Viral aos 15 meses. Em adultos, atualização de até 2 doses.',
    doses: '1 ou 2 doses.',
    route: 'Subcutânea (SC).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Garantir o intervalo mínimo de 30 dias de outras vacinas de vírus vivo.',
      'Investigar alergia grave ao ovo de galinha antes da aplicação.',
      'Evitar gravidez por pelo menos 30 dias pós-aplicação.'
    ],
    commonAdverseEvents: ['Febre e exantema leve entre o 5º e 12º dia pós-aplicação', 'Dor local.'],
    contraindications: ['Gestantes', 'Imunodepressão grave por doença ou medicação.'],
    tags: ['tríplice viral', 'sarampo', 'rubéola', 'caxumba', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Tríplice viral')
  },
  {
    id: 'vac-tetraviral',
    title: 'Tetra viral',
    subtitle: '15 meses • Dose única',
    category: 'vacina',
    ageGroups: ['15-meses', 'crianca'],
    summary: 'Associação da vacina tríplice viral com a vacina contra varicela (catapora).',
    prevents: ['Sarampo', 'Caxumba', 'Rubéola', 'Varicela (catapora)'],
    schedule: 'Aos 15 meses de idade.',
    doses: '1 dose (0,5 mL).',
    route: 'Subcutânea (SC).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Confirmar se a criança já tomou a 1ª dose de Tríplice Viral.',
      'Orientar sobre possíveis exantemas vacinais tardios.',
      'Evitar salicilatos (AAS) por 6 semanas após a vacinação.'
    ],
    commonAdverseEvents: ['Febre baixa', 'Exantema variceliforme.'],
    contraindications: ['Gestantes', 'Crianças com imunodeficiência severa.'],
    tags: ['tetra viral', 'varicela', 'catapora', 'sarampo', 'rubéola', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Tetra viral')
  },
  {
    id: 'vac-dtp',
    title: 'DTP',
    subtitle: '15 meses e 4 anos • Reforços',
    category: 'vacina',
    ageGroups: ['15-meses', '4-anos', 'crianca'],
    summary: 'Protege crianças menores de 7 anos contra difteria, tétano e coqueluche.',
    prevents: ['Difteria', 'Tétano', 'Coqueluche'],
    schedule: 'Reforços aos 15 meses e aos 4 anos de idade.',
    doses: '2 reforços.',
    route: 'Intramuscular profunda (IM).',
    administrationSite: 'Vasto lateral da coxa ou Glúteo.',
    nursingCare: [
      'Explicar que reações locais e febre são comuns.',
      'Garantir aplicação profunda para minimizar abscessos assépticos.'
    ],
    commonAdverseEvents: ['Dor, calor e edema no local', 'Febre moderada a alta', 'Irritabilidade.'],
    contraindications: ['Crianças a partir de 7 anos', 'Histórico de convulsão após dose anterior.'],
    tags: ['dtp', 'coqueluche', 'tétano', 'difteria', 'criança', 'obrigatória', 'reforço'],
    copyTemplates: defaultTemplates('DTP')
  },
  {
    id: 'vac-dt',
    title: 'dT (Dupla Adulto)',
    subtitle: 'Reforço a cada 10 anos',
    category: 'vacina',
    ageGroups: ['adolescente', 'adulto', 'idoso', 'gestante'],
    summary: 'Vacina de rotina para proteção contínua contra difteria e tétano em adultos e adolescentes.',
    prevents: ['Difteria', 'Tétano'],
    schedule: 'Reforço a cada 10 anos (ou 5 anos em ferimentos graves de alto risco).',
    doses: 'Reforço periódico.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Perguntar sobre a data do último reforço contra o tétano.',
      'Orientar sobre mialgia ou dor local transitória.'
    ],
    commonAdverseEvents: ['Dor local', 'Endurecimento local leve', 'Cefaleia.'],
    contraindications: ['Anafilaxia anterior a toxoides tetânicos ou diftéricos.'],
    tags: ['dt', 'tétano', 'difteria', 'adolescente', 'adulto', 'idoso', 'gestante'],
    copyTemplates: defaultTemplates('dT')
  },
  {
    id: 'vac-dtpa',
    title: 'dTpa',
    subtitle: 'A partir da 20ª semana',
    category: 'vacina',
    ageGroups: ['gestante', 'profissional-saude'],
    summary: 'Formulação acelular indicada para gestantes e profissionais de saúde, visando a prevenção do coqueluche no lactente.',
    prevents: ['Difteria', 'Tétano', 'Coqueluche acelular'],
    schedule: 'A partir da 20ª semana de gestação em todas as gestações. Profissionais de saúde da neonatologia.',
    doses: '1 dose a cada gestação.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Garantir que seja aplicada a cada nova gestação, independente do tempo da última dose.',
      'Checar se a idade gestacional está acima de 20 semanas.'
    ],
    commonAdverseEvents: ['Dor e vermelhidão no local', 'Fadiga', 'Febre baixa.'],
    contraindications: ['Reação anafilática prévia à dose anterior.'],
    tags: ['dtpa', 'gestação', 'coqueluche', 'tétano', 'gestante', 'profissional-saude'],
    copyTemplates: defaultTemplates('dTpa')
  },
  {
    id: 'vac-hpv',
    title: 'HPV',
    subtitle: '9 a 14 anos • Dose única',
    category: 'vacina',
    ageGroups: ['adolescente'],
    summary: 'Previne infecções pelo vírus HPV, reduzindo drasticamente o risco de câncer de colo do útero e verrugas genitais.',
    prevents: ['Câncer do colo do útero', 'Verrugas genitais', 'Câncer anal e peniano'],
    schedule: 'Meninos e meninas de 9 a 14 anos. Esquema de dose única no PNI.',
    doses: 'Dose única.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Recomendar repouso de 15 minutos sentada pós-aplicação para evitar síncope vasovagal.',
      'Explicar que a vacina é preventiva e mais eficaz antes da atividade sexual.'
    ],
    commonAdverseEvents: ['Dor no local da injeção', 'Cefaleia leve', 'Tontura transitória.'],
    contraindications: ['Gestantes.'],
    tags: ['hpv', 'câncer', 'adolescente', 'imunobiológico'],
    copyTemplates: defaultTemplates('HPV')
  },
  {
    id: 'vac-influenza',
    title: 'Influenza',
    subtitle: 'Campanha anual',
    category: 'vacina',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso', 'gestante', 'profissional-saude'],
    summary: 'Vacina anual fragmentada e inativada contra os principais vírus da gripe em circulação.',
    prevents: ['Gripe (Influenza A e B)', 'Pneumonia secundária à gripe'],
    schedule: 'Campanha anual de vacinação, recomendada prioritariamente para grupos de risco e profissionais.',
    doses: 'Anual (0,5 mL).',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana ou vasto lateral.',
    nursingCare: [
      'Garantir aplicação da cepa atualizada do ano vigente.',
      'Esclarecer que a vacina é inativada e NÃO causa gripe.'
    ],
    commonAdverseEvents: ['Dor local', 'Febre baixa e mialgia nas primeiras 48 horas.'],
    contraindications: ['Anafilaxia grave ao ovo de galinha.'],
    tags: ['influenza', 'gripe', 'anual', 'campanha'],
    copyTemplates: defaultTemplates('Influenza')
  },
  {
    id: 'vac-covid',
    title: 'Covid-19',
    subtitle: 'Conforme calendário vigente',
    category: 'vacina',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso', 'gestante', 'profissional-saude'],
    summary: 'Imunobiológico contra o vírus SARS-CoV-2, reduzindo hospitalizações e formas graves da doença.',
    prevents: ['Covid-19 grave', 'Óbito por SARS-CoV-2'],
    schedule: 'Esquema básico e doses de reforço anuais ou semestrais para grupos prioritários.',
    doses: 'Conforme fabricante.',
    route: 'Intramuscular (IM).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Verificar marca comercial, lote, diluição e dosagem.',
      'Explicar possíveis reações sistêmicas leves.'
    ],
    commonAdverseEvents: ['Dor local', 'Fadiga e cefaleia', 'Febre baixa', 'Mialgia.'],
    contraindications: ['Anafilaxia anterior a componentes da fórmula.'],
    tags: ['covid-19', 'coronavírus', 'grupo especial'],
    copyTemplates: defaultTemplates('Covid-19')
  },
  {
    id: 'vac-hepa',
    title: 'Hepatite A',
    subtitle: '15 meses • Dose única',
    category: 'vacina',
    ageGroups: ['15-meses', 'crianca'],
    summary: 'Protege contra a infecção aguda do fígado causada pelo vírus da Hepatite A.',
    prevents: ['Hepatite A', 'Insuficiência hepática aguda'],
    schedule: 'Dose única aos 15 meses de idade (limite até 5 anos incompletos).',
    doses: 'Dose única (0,5 mL).',
    route: 'Intramuscular (IM).',
    administrationSite: 'Vasto lateral da coxa ou deltoide (conforme idade).',
    nursingCare: [
      'Verificar se há vacinação prévia ou comprovação laboratorial.',
      'Orientar compressa fria local em caso de hiperemia ou dor.'
    ],
    commonAdverseEvents: ['Dor local leve', 'Vermelhidão', 'Febre baixa transitória.'],
    contraindications: ['Anafilaxia a dose ou componentes anteriores.'],
    tags: ['hepatite a', 'hepa', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Hepatite A')
  },
  {
    id: 'vac-varicela',
    title: 'Varicela',
    subtitle: '4 anos • Segunda dose',
    category: 'vacina',
    ageGroups: ['4-anos', 'crianca'],
    summary: 'Previne contra a varicela (catapora) e suas complicações infecciosas cutâneas secundárias.',
    prevents: ['Varicela (catapora)', 'Infecções de pele secundárias'],
    schedule: 'Segunda dose aplicada aos 4 anos de idade.',
    doses: 'Dose única de reforço aos 4 anos (0,5 mL).',
    route: 'Subcutânea (SC).',
    administrationSite: 'Região deltoideana.',
    nursingCare: [
      'Lembrar que é vírus vivo atenuado. Investigar imunossupressão.',
      'Evitar o uso de ácido acetilsalicílico (AAS) por 6 semanas após aplicação.'
    ],
    commonAdverseEvents: ['Dor local leve', 'Febre baixa', 'Pequenas bolhas localizadas na pele.'],
    contraindications: ['Gestantes', 'Imunodeprimidos graves.'],
    tags: ['varicela', 'catapora', 'criança', 'obrigatória'],
    copyTemplates: defaultTemplates('Varicela')
  },

  // ── CUIDADOS E SITUAÇÕES ESPECIAIS ──
  {
    id: 'vac-cuidados-sala',
    title: 'Cuidados de Enfermagem na Sala de Vacina',
    category: 'cuidados-enfermagem',
    ageGroups: ['profissional-saude'],
    summary: 'Procedimentos e boas práticas essenciais para a segurança e eficácia das imunizações.',
    nursingCare: [
      'Higienizar as mãos antes e após cada aplicação.',
      'Manter a rede de frio controlada rigorosamente entre +2°C e +8°C, anotando a temperatura duas vezes ao dia.',
      'Avaliar e triar o cartão vacinal do usuário, identificando quais vacinas precisam ser feitas hoje.',
      'Confirmar os 9 certos na administração de medicamentos/vacinas.',
      'Realizar a aspiração correta do imunobiológico apenas no momento da aplicação, evitando pré-aspirar várias seringas.',
      'Organizar os resíduos biológicos e perfurocortantes em caixas coletoras apropriadas (Descarpack).'
    ],
    tags: ['sala de vacina', 'rede de frio', 'segurança', 'boas práticas', 'enfermagem'],
    copyTemplates: defaultTemplates('Cuidados de Enfermagem')
  },
  {
    id: 'vac-atraso',
    title: 'Conduta em Atraso Vacinal',
    category: 'atraso-vacinal',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso'],
    summary: 'Diretrizes práticas para acolhimento e atualização de cartões de vacinação atrasados.',
    delayedScheduleGuidance: 'Não reiniciar esquemas vacinais iniciados, apenas completar as doses que faltam, respeitando os intervalos mínimos entre elas. Dar preferência para vacinas combinadas (ex: Pentavalente) para reduzir picadas. Em caso de perda total do cartão, seguir orientações de esquema para paciente sem cartão conforme idade atual.',
    nursingCare: [
      'Avaliar o histórico e calcular os intervalos mínimos recomendados.',
      'Não reiniciar esquemas vacinais devido a atrasos.',
      'Acolher e orientar o paciente/família sem julgamentos sobre o atraso.'
    ],
    tags: ['atraso vacinal', 'atualização', 'pni', 'resgate', 'intervalo mínimo'],
    copyTemplates: defaultTemplates('Conduta Atraso')
  },
  {
    id: 'vac-eventos-adversos',
    title: 'Eventos Adversos Pós-Vacinação (EAPV)',
    category: 'evento-adverso',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso', 'gestante'],
    summary: 'Mapeamento das principais reações adversas pós-vacinais e conduta profissional de enfermagem.',
    commonAdverseEvents: [
      'Reações locais (dor, rubor, calor, edema e nódulo): compressas frias locais.',
      'Reações sistêmicas leves (febre baixa, mialgia, cefaleia, irritabilidade): antitérmicos e analgésicos sob prescrição.',
      'Episódio Hipotônico-Hiporresponsivo (EHH): perda de tônus muscular, palidez e sonolência nas primeiras 48h. Conduta: notificar e usar VIP no lugar de DTP na próxima dose.',
      'Reação anafilática imediata (raro): adrenalina IM e suporte de emergência.'
    ],
    nursingCare: [
      'Orientar preventivamente o paciente/responsável sobre o que é esperado e o que é sinal de alerta.',
      'Notificar todo evento adverso moderado ou grave no sistema de notificação de EAPV.',
      'Garantir que a equipe saiba agir rapidamente em casos de anafilaxia na unidade.'
    ],
    tags: ['eventos adversos', 'eapv', 'notificação', 'segurança do paciente', 'reação'],
    copyTemplates: defaultTemplates('Eventos Adversos')
  },
  {
    id: 'vac-orientacoes-pos',
    title: 'Orientações Após Vacinação',
    category: 'cuidados-enfermagem',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso', 'gestante'],
    summary: 'Instruções para o paciente ou responsável sobre cuidados domiciliares pós-vacinação.',
    nursingCare: [
      'Orientar compressa fria no local da aplicação em caso de dor, vermelhidão ou inchaço nas primeiras 24-48 horas. Não colocar compressa quente.',
      'Não aplicar pomadas, álcool ou outros produtos no local da vacina (especialmente BCG).',
      'Manter alimentação leve e hidratação oral adequada.',
      'Orientar a retornar à unidade se a criança apresentar febre alta persistente, choro inconsolável por mais de 3 horas ou convulsões.'
    ],
    tags: ['orientações', 'pós-vacina', 'cuidados domiciliares', 'educação em saúde'],
    copyTemplates: defaultTemplates('Orientações Pós')
  },
  {
    id: 'vac-registro-modelo',
    title: 'Registro de Vacina Administrada',
    category: 'cuidados-enfermagem',
    ageGroups: ['profissional-saude'],
    summary: 'Padrão ouro de anotação de enfermagem para imunobiológicos administrados na unidade.',
    nursingCare: [
      'Conferir e anotar o nome do imunobiológico, fabricante, lote, validade, dose, via e local de administração.',
      'Anotar a identificação do vacinador e a data do atendimento.',
      'Registrar no cartão de vacina do usuário e no sistema de informação correspondente (SI-PNI).'
    ],
    tags: ['registro', 'anotação de enfermagem', 'documentação', 'lote', 'si-pni'],
    copyTemplates: defaultTemplates('Registro de Vacina')
  },
  {
    id: 'vac-situacao-gestantes',
    title: 'Vacinação em Gestantes',
    category: 'situacao-especial',
    ageGroups: ['gestante'],
    summary: 'Cuidados críticos na seleção de vacinas e segurança do binômio mãe-feto.',
    nursingCare: [
      'Contraindicar vacinas de vírus vivos atenuados (ex: Tríplice Viral, Varicela, Febre Amarela).',
      'Explicar o benefício da transferência de anticorpos maternos.',
      'Garantir a verificação da idade gestacional antes de aplicar a vacina dTpa (≥ 20 semanas).'
    ],
    contraindications: ['Vacinas de vírus vivos atenuados (Tríplice viral, Tetra viral, Febre amarela, Varicela).'],
    tags: ['gestantes', 'obstetrícia', 'contraindicações', 'vírus vivo', 'dtpa'],
    copyTemplates: defaultTemplates('Vacinação Gestantes')
  },
  {
    id: 'vac-situacao-idosos',
    title: 'Vacinação em Idosos',
    category: 'situacao-especial',
    ageGroups: ['idoso'],
    summary: 'Cuidados na imunização da população idosa e abordagem humanizada.',
    nursingCare: [
      'Avaliar fragilidade cutânea e atrofia muscular ao selecionar a agelha.',
      'Orientar exaustivamente sobre a vacinação contra Influenza.',
      'Garantir local seguro para que o idoso aguarde sentado por alguns minutos se necessário.'
    ],
    tags: ['idoso', 'geriatria', 'gripe', 'musculatura', 'atendimento'],
    copyTemplates: defaultTemplates('Vacinação Idosos')
  },
  {
    id: 'vac-situacao-profissionais',
    title: 'Vacinação em Profissionais de Saúde',
    category: 'situacao-especial',
    ageGroups: ['profissional-saude'],
    summary: 'Esquema vacinal obrigatório e recomendado para proteção ocupacional dos profissionais de enfermagem.',
    nursingCare: [
      'Garantir a imunização completa contra Hepatite B.',
      'Manter a vacina dT atualizada e aplicar reforço com dTpa se atuar em neonatologia/maternidade.',
      'Garantir vacinação anual contra Influenza e atualização contra a Covid-19.'
    ],
    tags: ['profissional de saúde', 'saúde ocupacional', 'hepatite b', 'anti-hbs', 'coqueluche'],
    copyTemplates: defaultTemplates('Vacinação Profissionais')
  },
  {
    id: 'vac-sem-cartao',
    title: 'Paciente Sem Cartão Vacinal',
    category: 'situacao-especial',
    ageGroups: ['crianca', 'adolescente', 'adulto', 'idoso'],
    summary: 'Conduta e roteiro de resgate vacinal para pacientes que perderam ou não possuem cartão.',
    delayedScheduleGuidance: 'Considerar o pacote como não vacinado. Iniciar esquemas básicos prioritários conforme a idade atual do paciente (ex: Hepatite B, dT, Tríplice Viral).',
    nursingCare: [
      'Investigar se há histórico gravado em sistemas nacionais (SI-PNI) antes de reiniciar do zero.',
      'Iniciar esquema de resgate conforme idade.',
      'Anotar "Resgate" ou "Segunda via" no novo cartão vacinal.'
    ],
    tags: ['sem cartão', 'resgate vacinal', 'segunda via', 'início de esquema', 'si-pni'],
    copyTemplates: defaultTemplates('Paciente Sem Cartão')
  }
];

import { vaccinationTimelines } from './vaccinationCalendars';

export const vaccinationTimelineItems: VaccinationTimelineItem[] = vaccinationTimelines.crianca;

export const vaccinationClinicalItems: ClinicalItem[] = rawVaccinationData.map(makeVaccinationItem);
