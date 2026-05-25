import { getDatabaseConnection } from './connection';
import {
  Medication,
  MedicationFilter,
  MedicationImportResult
} from '../types/medication';

type MedicationRow = {
  id: string;
  grupo: string;
  nome_farmaco: string;
  nomes_comerciais: string;
  indicacao_resumo: string;
  efeitos_adversos_principais: string;
  dose_usual_referencia: string;
  vias_administracao: string;
  preparo_diluicao: string;
  pode_diluir_em_sf09: string;
  observacao_sobre_soro: string;
  cuidados_rapidos_enfermagem: string;
  alto_risco: number;
  controlado: number;
  antimicrobiano: number;
  possui_calculadora_dose: number;
  tipo_calculadora_dose: Medication['tipoCalculadoraDose'];
  fonte: string;
  fontes_clinicas?: string | null;
  nivel_confianca?: Medication['nivelConfianca'] | null;
  revisado_por?: string | null;
  data_revisao?: string | null;
  ultima_revisao: string;
  status_revisao: Medication['statusRevisao'];
  tags: string;
  faixa_dose_segura?: string | null;
};

export type MedicationSearchOptions = {
  favoriteIds?: string[];
  filter?: MedicationFilter;
  grupo?: string;
  query?: string;
};

export async function upsertMedication(medication: Medication) {
  const db = await getDatabaseConnection();

  await db.runAsync(
    `INSERT INTO medications (
      id,
      grupo,
      nome_farmaco,
      nomes_comerciais,
      indicacao_resumo,
      efeitos_adversos_principais,
      dose_usual_referencia,
      vias_administracao,
      preparo_diluicao,
      pode_diluir_em_sf09,
      observacao_sobre_soro,
      cuidados_rapidos_enfermagem,
      alto_risco,
      controlado,
      antimicrobiano,
      possui_calculadora_dose,
      tipo_calculadora_dose,
      fonte,
      fontes_clinicas,
      nivel_confianca,
      revisado_por,
      data_revisao,      ultima_revisao,
      status_revisao,
      tags,
      faixa_dose_segura
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      grupo = excluded.grupo,
      nome_farmaco = excluded.nome_farmaco,
      nomes_comerciais = excluded.nomes_comerciais,
      indicacao_resumo = excluded.indicacao_resumo,
      efeitos_adversos_principais = excluded.efeitos_adversos_principais,
      dose_usual_referencia = excluded.dose_usual_referencia,
      vias_administracao = excluded.vias_administracao,
      preparo_diluicao = excluded.preparo_diluicao,
      pode_diluir_em_sf09 = excluded.pode_diluir_em_sf09,
      observacao_sobre_soro = excluded.observacao_sobre_soro,
      cuidados_rapidos_enfermagem = excluded.cuidados_rapidos_enfermagem,
      alto_risco = excluded.alto_risco,
      controlado = excluded.controlado,
      antimicrobiano = excluded.antimicrobiano,
      possui_calculadora_dose = excluded.possui_calculadora_dose,
      tipo_calculadora_dose = excluded.tipo_calculadora_dose,
      fonte = excluded.fonte,
      fontes_clinicas = excluded.fontes_clinicas,
      nivel_confianca = excluded.nivel_confianca,
      revisado_por = excluded.revisado_por,
      data_revisao = excluded.data_revisao,
      ultima_revisao = excluded.ultima_revisao,
      status_revisao = excluded.status_revisao,
      tags = excluded.tags,
      faixa_dose_segura = excluded.faixa_dose_segura`,
    toMedicationParams(medication)
  );
}

export async function importMedicationRecords(records: Medication[]): Promise<MedicationImportResult> {
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  for (const record of records) {
    if (!isMedicationRecord(record)) {
      skipped += 1;
      continue;
    }

    const existing = await getMedicationById(record.id);
    await upsertMedication(record);

    if (existing) {
      updated += 1;
    } else {
      inserted += 1;
    }
  }

  return { inserted, skipped, updated };
}

export async function getMedicationById(id: string): Promise<Medication | null> {
  const db = await getDatabaseConnection();
  const row = await db.getFirstAsync<MedicationRow>(
    'SELECT * FROM medications WHERE id = ? LIMIT 1',
    [id]
  );

  return row ? rowToMedication(row) : null;
}

export async function getMedications(): Promise<Medication[]> {
  const db = await getDatabaseConnection();
  const rows = await db.getAllAsync<MedicationRow>(
    'SELECT * FROM medications ORDER BY nome_farmaco ASC'
  );

  return rows.map(rowToMedication);
}

export async function searchMedications({
  favoriteIds,
  filter = 'todos',
  grupo,
  query
}: MedicationSearchOptions = {}): Promise<Medication[]> {
  const db = await getDatabaseConnection();
  const filters: string[] = [];
  const params: string[] = [];

  if (grupo) {
    filters.push('grupo = ?');
    params.push(grupo);
  }

  if (filter === 'altoRisco') {
    filters.push('alto_risco = 1');
  } else if (filter === 'controlado') {
    filters.push('controlado = 1');
  } else if (filter === 'antimicrobiano') {
    filters.push('antimicrobiano = 1');
  } else if (filter === 'injetavel') {
    filters.push('tags LIKE ?');
    params.push('%injetavel%');
  } else if (filter === 'pediatria') {
    filters.push('tags LIKE ?');
    params.push('%pediatria%');
  }

  const where = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
  const rows = await db.getAllAsync<MedicationRow>(
    `SELECT * FROM medications ${where} ORDER BY nome_farmaco ASC`,
    params
  );
  let medications = rows.map(rowToMedication);

  if (filter === 'favoritos') {
    const favorites = new Set(favoriteIds ?? []);
    medications = medications.filter((medication) => favorites.has(medication.id));
  }

  const term = query?.trim();

  if (term) {
    medications = medications.filter((medication) => medicationMatchesQuery(medication, term));
  }

  return medications;
}

function toMedicationParams(medication: Medication) {
  return [
    medication.id,
    medication.grupo,
    medication.nomeFarmaco,
    JSON.stringify(medication.nomesComerciais),
    medication.indicacaoResumo,
    stringifyMedicationField(medication.efeitosAdversosPrincipais),
    medication.doseUsualReferencia,
    stringifyMedicationField(medication.viasAdministracao),
    getMedicationDilution(medication),
    stringifySf09(medication.podeDiluirEmSF09),
    medication.observacaoSobreSoro,
    stringifyMedicationField(medication.cuidadosRapidosEnfermagem),
    medication.altoRisco ? 1 : 0,
    medication.controlado ? 1 : 0,
    medication.antimicrobiano ? 1 : 0,
    medication.possuiCalculadoraDose ? 1 : 0,
    medication.tipoCalculadoraDose,
    medication.fonte,
    JSON.stringify(medication.fontesClinicas ?? {}),
    medication.nivelConfianca ?? 'pendente',
    medication.revisadoPor ?? null,
    getReviewDate(medication),
    getReviewDate(medication),
    medication.statusRevisao,
    JSON.stringify(medication.tags ?? []),
    medication.faixaDoseSegura ? JSON.stringify(medication.faixaDoseSegura) : null
  ];
}

function rowToMedication(row: MedicationRow): Medication {
  return {
    altoRisco: row.alto_risco === 1,
    antimicrobiano: row.antimicrobiano === 1,
    controlado: row.controlado === 1,
    cuidadosRapidosEnfermagem: row.cuidados_rapidos_enfermagem,
    doseUsualReferencia: row.dose_usual_referencia,
    efeitosAdversosPrincipais: row.efeitos_adversos_principais,
    fonte: row.fonte,
    fontesClinicas: parseJsonObject(row.fontes_clinicas),
    grupo: row.grupo,
    id: row.id,
    indicacaoResumo: row.indicacao_resumo,
    nomeFarmaco: row.nome_farmaco,
    nomesComerciais: parseJsonArray(row.nomes_comerciais),
    nivelConfianca: row.nivel_confianca ?? 'pendente',
    observacaoSobreSoro: row.observacao_sobre_soro,
    podeDiluirEmSF09: row.pode_diluir_em_sf09,
    possuiCalculadoraDose: row.possui_calculadora_dose === 1,
    preparoDiluição: row.preparo_diluicao,
    revisadoPor: row.revisado_por ?? undefined,
    dataRevisao: row.data_revisao ?? row.ultima_revisao,
    statusRevisao: row.status_revisao,
    tags: parseJsonArray(row.tags),
    tipoCalculadoraDose: row.tipo_calculadora_dose,
    ultimaRevisao: row.ultima_revisao,
    viasAdministracao: row.vias_administracao,
    faixaDoseSegura: parseSafeDoseRange(row.faixa_dose_segura)
  };
}

function parseSafeDoseRange(value?: string | null): Medication['faixaDoseSegura'] {
  if (!value) return undefined;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function parseJsonArray(value: string) {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function parseJsonObject(value?: string | null) {
  if (!value) {
    return {};
  }

  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function stringifyMedicationField(value: string | string[]) {
  return Array.isArray(value) ? value.map((item) => `- ${item}`).join('\n') : value;
}

function stringifySf09(value: Medication['podeDiluirEmSF09']) {
  if (value === true) {
    return 'Sim';
  }

  if (value === false) {
    return 'Não';
  }

  if (value === null) {
    return 'Depende da apresentação/protocolo institucional';
  }

  return value;
}

function getMedicationDilution(medication: Medication) {
  return medication.preparoDiluicao ?? medication.preparoDiluição ?? 'Consultar bula/protocolo institucional';
}

function getReviewDate(medication: Medication) {
  return medication.dataRevisao ?? medication.ultimaRevisao ?? new Date().toISOString().slice(0, 10);
}

function medicationMatchesQuery(medication: Medication, query: string) {
  const searchable = [
    medication.nomeFarmaco,
    medication.grupo,
    medication.indicacaoResumo,
    ...medication.nomesComerciais,
    ...(medication.tags ?? [])
  ].join(' ');

  return normalizeForSearch(searchable).includes(normalizeForSearch(query));
}

function normalizeForSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function isMedicationRecord(record: Medication) {
  return Boolean(
    record?.id &&
      record.grupo &&
      record.nomeFarmaco &&
      record.statusRevisao &&
      Array.isArray(record.nomesComerciais) &&
      (!record.tags || Array.isArray(record.tags))
  );
}
