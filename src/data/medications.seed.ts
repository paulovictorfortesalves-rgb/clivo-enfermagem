import { ClinicalItem } from '../types/content';
import { mergeMedications } from './medications.merge';
import { reviewedMedicationsSeed } from './medications.reviewed.seed';
import {
  Medication,
  MedicationDoseCalculatorType
} from '../types/medication';

type MedicationGroupSeed = {
  grupo: string;
  medicamentos: string[];
};

const pending = 'Consultar bula/protocolo institucional';
const defaultSource = 'Bulário Eletrônico da Anvisa, Rename, bula profissional e protocolo institucional.';
const reviewDate = '2026-05-20';

export const medicationGroups = [
  'Analgésicos e antitérmicos',
  'Anti-inflamatórios',
  'Antibióticos',
  'Antifúngicos',
  'Antivirais',
  'Anti-hipertensivos',
  'Diuréticos',
  'Antidiabéticos e insulinas',
  'Anticoagulantes e antiagregantes',
  'Cardiovasculares e emergência',
  'Broncodilatadores e respiratórios',
  'Corticoides',
  'Antialérgicos',
  'Gastrointestinais',
  'Antieméticos',
  'Neurológicos e psiquiátricos',
  'Sedação, anestesia e UTI',
  'Eletrólitos, soluções e reposição',
  'Vitaminas e minerais',
  'Obstetrícia e ginecologia',
  'Pediatria e neonatologia',
  'Dermatológicos e tópicos',
  'Oftálmicos e otológicos',
  'Antissépticos e soluções de uso hospitalar'
];

const medicationGroupSeeds: MedicationGroupSeed[] = [
  {
    grupo: 'Analgésicos e antitérmicos',
    medicamentos: [
      'Dipirona',
      'Paracetamol',
      'Ibuprofeno',
      'Cetoprofeno',
      'Tramadol',
      'Morfina',
      'Codeína',
      'Nalbufina',
      'Fentanil',
      'Metadona'
    ]
  },
  {
    grupo: 'Anti-inflamatórios',
    medicamentos: [
      'Diclofenaco',
      'Nimesulida',
      'Naproxeno',
      'Tenoxicam',
      'Meloxicam',
      'Celecoxibe',
      'Piroxicam',
      'Ácido acetilsalicílico',
      'Indometacina',
      'Etoricoxibe'
    ]
  },
  {
    grupo: 'Antibióticos',
    medicamentos: [
      'Amoxicilina',
      'Amoxicilina + clavulanato',
      'Cefalexina',
      'Cefazolina',
      'Ceftriaxona',
      'Cefepima',
      'Cefuroxima',
      'Cefotaxima',
      'Azitromicina',
      'Claritromicina',
      'Eritromicina',
      'Ciprofloxacino',
      'Levofloxacino',
      'Moxifloxacino',
      'Metronidazol',
      'Clindamicina',
      'Gentamicina',
      'Amicacina',
      'Vancomicina',
      'Meropenem',
      'Imipenem',
      'Piperacilina + tazobactam',
      'Oxacilina',
      'Ampicilina',
      'Sulfametoxazol + trimetoprima',
      'Nitrofurantoína',
      'Doxiciclina',
      'Linezolida',
      'Polimixina B',
      'Tigeciclina'
    ]
  },
  {
    grupo: 'Antifúngicos',
    medicamentos: [
      'Fluconazol',
      'Cetoconazol',
      'Itraconazol',
      'Nistatina',
      'Anfotericina B',
      'Terbinafina',
      'Miconazol',
      'Clotrimazol'
    ]
  },
  {
    grupo: 'Antivirais',
    medicamentos: [
      'Aciclovir',
      'Oseltamivir',
      'Valaciclovir',
      'Zidovudina',
      'Lamivudina',
      'Tenofovir',
      'Efavirenz',
      'Ritonavir'
    ]
  },
  {
    grupo: 'Anti-hipertensivos',
    medicamentos: [
      'Captopril',
      'Enalapril',
      'Losartana',
      'Valsartana',
      'Anlodipino',
      'Nifedipino',
      'Atenolol',
      'Metoprolol',
      'Carvedilol',
      'Propranolol',
      'Hidralazina',
      'Metildopa',
      'Clonidina',
      'Ramipril'
    ]
  },
  {
    grupo: 'Diuréticos',
    medicamentos: [
      'Furosemida',
      'Hidroclorotiazida',
      'Espironolactona',
      'Manitol',
      'Bumetanida',
      'Clortalidona'
    ]
  },
  {
    grupo: 'Antidiabéticos e insulinas',
    medicamentos: [
      'Insulina regular',
      'Insulina NPH',
      'Insulina glargina',
      'Insulina lispro',
      'Insulina asparte',
      'Metformina',
      'Glibenclamida',
      'Gliclazida',
      'Empagliflozina',
      'Dapagliflozina',
      'Semaglutida',
      'Liraglutida'
    ]
  },
  {
    grupo: 'Anticoagulantes e antiagregantes',
    medicamentos: [
      'Heparina não fracionada',
      'Enoxaparina',
      'Varfarina',
      'Rivaroxabana',
      'Apixabana',
      'Clopidogrel',
      'Ácido acetilsalicílico antiagregante',
      'Alteplase',
      'Tenecteplase',
      'Protamina'
    ]
  },
  {
    grupo: 'Cardiovasculares e emergência',
    medicamentos: [
      'Adrenalina',
      'Noradrenalina',
      'Dopamina',
      'Dobutamina',
      'Amiodarona',
      'Adenosina',
      'Atropina',
      'Lidocaína',
      'Nitroglicerina',
      'Nitroprussiato de sódio',
      'Digoxina',
      'Isossorbida',
      'Sulfato de magnésio',
      'Gluconato de cálcio',
      'Cloreto de potássio'
    ]
  },
  {
    grupo: 'Broncodilatadores e respiratórios',
    medicamentos: [
      'Salbutamol',
      'Fenoterol',
      'Ipratrópio',
      'Formoterol',
      'Budesonida',
      'Beclometasona',
      'Aminofilina',
      'Acetilcisteína',
      'Ambroxol',
      'Levodropropizina'
    ]
  },
  {
    grupo: 'Corticoides',
    medicamentos: [
      'Hidrocortisona',
      'Dexametasona',
      'Prednisona',
      'Prednisolona',
      'Metilprednisolona',
      'Betametasona'
    ]
  },
  {
    grupo: 'Antialérgicos',
    medicamentos: [
      'Loratadina',
      'Desloratadina',
      'Dexclorfeniramina',
      'Prometazina',
      'Fexofenadina',
      'Hidroxizina'
    ]
  },
  {
    grupo: 'Gastrointestinais',
    medicamentos: [
      'Omeprazol',
      'Pantoprazol',
      'Ranitidina',
      'Simeticona',
      'Lactulose',
      'Bisacodil',
      'Óleo mineral',
      'Loperamida',
      'Racecadotrila',
      'Domperidona'
    ]
  },
  {
    grupo: 'Antieméticos',
    medicamentos: [
      'Ondansetrona',
      'Metoclopramida',
      'Dimenidrinato',
      'Bromoprida',
      'Meclizina'
    ]
  },
  {
    grupo: 'Neurológicos e psiquiátricos',
    medicamentos: [
      'Diazepam',
      'Clonazepam',
      'Midazolam',
      'Haloperidol',
      'Risperidona',
      'Quetiapina',
      'Amitriptilina',
      'Fluoxetina',
      'Sertralina',
      'Escitalopram',
      'Carbamazepina',
      'Fenitoína',
      'Fenobarbital',
      'Ácido valproico',
      'Levetiracetam',
      'Gabapentina',
      'Pregabalina',
      'Biperideno'
    ]
  },
  {
    grupo: 'Sedação, anestesia e UTI',
    medicamentos: [
      'Propofol',
      'Cetamina',
      'Etomidato',
      'Rocurônio',
      'Succinilcolina',
      'Cisatracúrio',
      'Dexmedetomidina',
      'Remifentanil'
    ]
  },
  {
    grupo: 'Eletrólitos, soluções e reposição',
    medicamentos: [
      'Soro fisiológico 0,9%',
      'Soro glicosado 5%',
      'Ringer lactato',
      'Glicose 50%',
      'Bicarbonato de sódio',
      'Cloreto de sódio hipertônico',
      'Cloreto de potássio',
      'Fosfato de potássio'
    ]
  },
  {
    grupo: 'Vitaminas e minerais',
    medicamentos: [
      'Sulfato ferroso',
      'Ácido fólico',
      'Vitamina B12',
      'Vitamina K',
      'Tiamina',
      'Polivitamínico'
    ]
  }
];

const highRiskNames = new Set([
  'Morfina',
  'Fentanil',
  'Metadona',
  'Insulina regular',
  'Insulina NPH',
  'Insulina glargina',
  'Insulina lispro',
  'Insulina asparte',
  'Heparina não fracionada',
  'Enoxaparina',
  'Varfarina',
  'Rivaroxabana',
  'Apixabana',
  'Alteplase',
  'Tenecteplase',
  'Protamina',
  'Adrenalina',
  'Noradrenalina',
  'Dopamina',
  'Dobutamina',
  'Amiodarona',
  'Adenosina',
  'Nitroglicerina',
  'Nitroprussiato de sódio',
  'Digoxina',
  'Sulfato de magnésio',
  'Gluconato de cálcio',
  'Cloreto de potássio',
  'Aminofilina',
  'Propofol',
  'Cetamina',
  'Etomidato',
  'Rocurônio',
  'Succinilcolina',
  'Cisatracúrio',
  'Dexmedetomidina',
  'Remifentanil',
  'Glicose 50%',
  'Bicarbonato de sódio',
  'Cloreto de sódio hipertônico',
  'Fosfato de potássio'
]);

const controlledNames = new Set([
  'Tramadol',
  'Morfina',
  'Codeína',
  'Nalbufina',
  'Fentanil',
  'Metadona',
  'Diazepam',
  'Clonazepam',
  'Midazolam',
  'Haloperidol',
  'Risperidona',
  'Quetiapina',
  'Amitriptilina',
  'Fluoxetina',
  'Sertralina',
  'Escitalopram',
  'Carbamazepina',
  'Fenitoína',
  'Fenobarbital',
  'Ácido valproico',
  'Levetiracetam',
  'Gabapentina',
  'Pregabalina',
  'Biperideno',
  'Propofol',
  'Cetamina',
  'Etomidato',
  'Remifentanil',
  'Dexmedetomidina'
]);

const injectableNames = new Set([
  'Dipirona',
  'Paracetamol',
  'Cetoprofeno',
  'Tramadol',
  'Morfina',
  'Nalbufina',
  'Fentanil',
  'Diclofenaco',
  'Tenoxicam',
  'Cefazolina',
  'Ceftriaxona',
  'Cefepima',
  'Cefotaxima',
  'Metronidazol',
  'Clindamicina',
  'Gentamicina',
  'Amicacina',
  'Vancomicina',
  'Meropenem',
  'Imipenem',
  'Piperacilina + tazobactam',
  'Oxacilina',
  'Ampicilina',
  'Anfotericina B',
  'Aciclovir',
  'Furosemida',
  'Manitol',
  'Insulina regular',
  'Insulina NPH',
  'Insulina glargina',
  'Insulina lispro',
  'Insulina asparte',
  'Heparina não fracionada',
  'Enoxaparina',
  'Alteplase',
  'Tenecteplase',
  'Protamina',
  'Adrenalina',
  'Noradrenalina',
  'Dopamina',
  'Dobutamina',
  'Amiodarona',
  'Adenosina',
  'Atropina',
  'Lidocaína',
  'Nitroglicerina',
  'Nitroprussiato de sódio',
  'Sulfato de magnésio',
  'Gluconato de cálcio',
  'Cloreto de potássio',
  'Aminofilina',
  'Hidrocortisona',
  'Dexametasona',
  'Metilprednisolona',
  'Betametasona',
  'Prometazina',
  'Ondansetrona',
  'Metoclopramida',
  'Dimenidrinato',
  'Bromoprida',
  'Diazepam',
  'Midazolam',
  'Fenitoína',
  'Fenobarbital',
  'Propofol',
  'Cetamina',
  'Etomidato',
  'Rocurônio',
  'Succinilcolina',
  'Cisatracúrio',
  'Dexmedetomidina',
  'Remifentanil',
  'Soro fisiológico 0,9%',
  'Soro glicosado 5%',
  'Ringer lactato',
  'Glicose 50%',
  'Bicarbonato de sódio',
  'Cloreto de sódio hipertônico',
  'Fosfato de potássio',
  'Vitamina K',
  'Vitamina B12'
]);

const pediatricTagNames = new Set([
  'Dipirona',
  'Paracetamol',
  'Ibuprofeno',
  'Amoxicilina',
  'Amoxicilina + clavulanato',
  'Cefalexina',
  'Ceftriaxona',
  'Azitromicina',
  'Metronidazol',
  'Gentamicina',
  'Amicacina',
  'Vancomicina',
  'Aciclovir',
  'Oseltamivir',
  'Salbutamol',
  'Ipratrópio',
  'Budesonida',
  'Hidrocortisona',
  'Dexametasona',
  'Prednisolona',
  'Loratadina',
  'Ondansetrona',
  'Metoclopramida',
  'Dimenidrinato',
  'Fenobarbital',
  'Levetiracetam',
  'Vitamina K'
]);

const calculatorTypes: Record<string, MedicationDoseCalculatorType> = {
  'Soro fisiológico 0,9%': 'gotejamento',
  'Soro glicosado 5%': 'gotejamento',
  'Ringer lactato': 'gotejamento',
  'Glicose 50%': 'diluicao',
  'Bicarbonato de sódio': 'diluicao',
  'Cloreto de sódio hipertônico': 'diluicao',
  'Cloreto de potássio': 'diluicao',
  'Fosfato de potássio': 'diluicao'
};

export const baseMedicationsSeed: Medication[] = medicationGroupSeeds.flatMap((group) =>
  group.medicamentos.map((name, index) => createMedication(group.grupo, name, index))
);

export const legacyMedicationItemIds = medicationGroupSeeds.flatMap((group) =>
  group.medicamentos.map((name, index) => `med-${String(index + 1).padStart(3, '0')}-${slugify(name)}`)
);

export const medicationsSeed = mergeMedications(baseMedicationsSeed, reviewedMedicationsSeed);

export const medicationClinicalItems: ClinicalItem[] = medicationsSeed.map((medication) => ({
  category_id: 'medicamentos',
  content: buildMedicationItemContent(medication),
  id: medication.id,
  is_featured: medication.altoRisco || medication.antimicrobiano ? 1 : 0,
  patient_profile: medication.tags?.includes('pediatria') ? 'Pediatria' : null,
  subtitle: `${medication.grupo}. Ficha rápida para consulta de enfermagem.`,
  tags: [
    medication.nomeFarmaco,
    medication.grupo,
    ...(medication.tags ?? []),
    medication.altoRisco ? 'alto risco' : '',
    medication.controlado ? 'controlado' : '',
    medication.antimicrobiano ? 'antimicrobiano' : ''
  ].filter(Boolean).join(','),
  title: medication.nomeFarmaco,
  type: 'medicamento'
}));

function createMedication(grupo: string, nomeFarmaco: string, index: number): Medication {
  const antimicrobiano = ['Antibióticos', 'Antifúngicos', 'Antivirais'].includes(grupo);
  const tipoCalculadoraDose = calculatorTypes[nomeFarmaco] ?? null;
  const tags = [
    normalizeForSearch(grupo),
    injectableNames.has(nomeFarmaco) ? 'injetavel' : '',
    pediatricTagNames.has(nomeFarmaco) ? 'pediatria' : '',
    antimicrobiano ? 'antimicrobiano' : '',
    highRiskNames.has(nomeFarmaco) ? 'alto_risco' : '',
    controlledNames.has(nomeFarmaco) ? 'controlado' : ''
  ].filter(Boolean);

  return {
    altoRisco: highRiskNames.has(nomeFarmaco),
    antimicrobiano,
    controlado: controlledNames.has(nomeFarmaco),
    cuidadosRapidosEnfermagem: 'Conferir paciente, medicamento, dose usual de referência, via, horário, alergias, apresentação disponível e protocolo institucional antes da administração. Registrar orientação, intercorrências e resposta observada.',
    doseUsualReferencia: pending,
    efeitosAdversosPrincipais: pending,
    fonte: defaultSource,
    fontesClinicas: {},
    grupo,
    id: getMedicationId(nomeFarmaco, grupo),
    indicacaoResumo: pending,
    nomeFarmaco,
    nomesComerciais: [pending],
    nivelConfianca: 'pendente',
    observacaoSobreSoro: 'Compatibilidade com soluções e concentração final devem ser confirmadas em bula/protocolo institucional antes do preparo.',
    podeDiluirEmSF09: pending,
    possuiCalculadoraDose: Boolean(tipoCalculadoraDose),
    preparoDiluição: pending,
    statusRevisao: 'pendente',
    tags,
    tipoCalculadoraDose,
    ultimaRevisao: reviewDate,
    viasAdministracao: pending
  };
}

function buildMedicationItemContent(medication: Medication) {
  return `
Nome do fármaco:
${medication.nomeFarmaco}

Nomes comerciais:
${formatMedicationField(medication.nomesComerciais)}

Indicado para:
${medication.indicacaoResumo}

Vias de administração:
${formatMedicationField(medication.viasAdministracao)}

Dose usual de referência:
${medication.doseUsualReferencia}

Como preparar/diluir:
${getMedicationDilution(medication)}

Pode diluir em soro fisiológico 0,9%?
${formatSf09(medication.podeDiluirEmSF09)}

Efeitos adversos principais:
${formatMedicationField(medication.efeitosAdversosPrincipais)}

Cuidados rápidos de enfermagem:
${formatMedicationField(medication.cuidadosRapidosEnfermagem)}

Fonte e data da revisão:
${medication.fonte}
Última revisão: ${medication.dataRevisao ?? medication.ultimaRevisao ?? reviewDate}
Status: ${medication.statusRevisao}
Nível de confiança: ${medication.nivelConfianca ?? 'pendente'}

Observações:
Consulta educacional. Não substitui prescrição, avaliação profissional, bula, farmacêutico ou protocolo institucional.`;
}

function slugify(value: string) {
  return normalizeForSearch(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getMedicationId(nomeFarmaco: string, grupo: string) {
  const slug = slugify(nomeFarmaco);

  if (slug === 'cloreto-de-potassio' && grupo === 'Eletrólitos, soluções e reposição') {
    return 'cloreto-de-potassio-reposicao';
  }

  return slug;
}

function getMedicationDilution(medication: Medication) {
  return medication.preparoDiluicao ?? medication.preparoDiluição ?? 'Consultar bula/protocolo institucional';
}

function formatSf09(value: Medication['podeDiluirEmSF09']) {
  if (value === true) return 'Sim';
  if (value === false) return 'Não';
  if (value === null) return 'Depende da apresentação/protocolo institucional';
  return value;
}

function formatMedicationField(value: string | string[]) {
  return Array.isArray(value) ? value.map((item) => `- ${item}`).join('\n') : value;
}

function normalizeForSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
