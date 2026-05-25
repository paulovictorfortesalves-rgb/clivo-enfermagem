export type VaccinationCategory =
  | 'calendario'
  | 'vacina'
  | 'situacao-especial'
  | 'cuidados-enfermagem'
  | 'atraso-vacinal'
  | 'evento-adverso';

export type VaccinationAgeGroup =
  | 'ao-nascer'
  | '2-meses'
  | '3-meses'
  | '4-meses'
  | '5-meses'
  | '6-meses'
  | '9-meses'
  | '12-meses'
  | '15-meses'
  | '4-anos'
  | 'crianca'
  | 'adolescente'
  | 'adulto'
  | 'idoso'
  | 'gestante'
  | 'profissional-saude';

export type VaccinationCalendarType =
  | 'crianca'
  | 'adolescente'
  | 'adulto'
  | 'idoso'
  | 'gestante'
  | 'profissional-saude'
  | 'atrasadas';

export type VaccinationItem = {
  id: string;
  title: string;
  subtitle?: string;
  category: VaccinationCategory;
  ageGroups: VaccinationAgeGroup[];
  tags: string[];
  summary: string;
  prevents?: string[];
  schedule?: string;
  doses?: string;
  route?: string;
  administrationSite?: string;
  nursingCare?: string[];
  commonAdverseEvents?: string[];
  contraindications?: string[];
  delayedScheduleGuidance?: string;
  importantNotes?: string[];
  copyTemplates?: {
    title: string;
    text: string;
  }[];
};

export type VaccinationTimelineItem = {
  id: string;
  calendarType: VaccinationCalendarType;
  ageLabel: string;
  subtitle?: string;
  vaccines: {
    id: string;
    name: string;
    doseInfo?: string;
    tag?: string;
  }[];
  notes?: string;
};


