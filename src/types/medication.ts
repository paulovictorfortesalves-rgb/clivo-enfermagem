export type MedicationReviewStatus = 'revisado' | 'pendente';
export type MedicationConfidenceLevel = 'alto' | 'moderado' | 'pendente';

export type MedicationSafeDoseRange = {
  minMgKg?: number | null;
  maxMgKg?: number | null;
  maxDiariaMg?: number | null;
  observacao?: string | null;
};

export type MedicationDoseCalculatorType =
  | 'dosePorPeso'
  | 'gotejamento'
  | 'diluicao'
  | 'doseMaximaDia'
  | 'insulina'
  | 'emergencia'
  | 'infusaoContinua'
  | 'nebulizacao'
  | 'validacaoDoseSegura';

export type Medication = {
  id: string;
  grupo: string;
  nomeFarmaco: string;
  nomesComerciais: string[];
  indicacaoResumo: string;
  efeitosAdversosPrincipais: string | string[];
  doseUsualReferencia: string;
  viasAdministracao: string | string[];
  preparoDiluição?: string;
  preparoDiluicao?: string;
  podeDiluirEmSF09: string | boolean | null;
  observacaoSobreSoro: string;
  cuidadosRapidosEnfermagem: string | string[];
  altoRisco: boolean;
  controlado: boolean;
  antimicrobiano: boolean;
  possuiCalculadoraDose: boolean;
  tipoCalculadoraDose: MedicationDoseCalculatorType | null;
  faixaDoseSegura?: MedicationSafeDoseRange;
  fonte: string;
  fontesClinicas?: {
    indicacao?: string;
    dose?: string;
    vias?: string;
    diluicao?: string;
    compatibilidadeSF09?: string;
    efeitosAdversos?: string;
    cuidadosEnfermagem?: string;
    cuidadosRapidosEnfermagem?: string;
    altoRisco?: string;
  };
  nivelConfianca?: MedicationConfidenceLevel;
  revisadoPor?: string;
  dataRevisao?: string;
  ultimaRevisao?: string;
  statusRevisao: MedicationReviewStatus;
  tags?: string[];
};

export type MedicationFilter =
  | 'todos'
  | 'altoRisco'
  | 'controlado'
  | 'antimicrobiano'
  | 'injetavel'
  | 'pediatria'
  | 'favoritos';

export type MedicationImportResult = {
  inserted: number;
  updated: number;
  skipped: number;
};
