export type CoreContentType =
  | 'admissao'
  | 'alta'
  | 'anotacao'
  | 'calculo'
  | 'calculadora'
  | 'consulta rápida'
  | 'consulta_rapida'
  | 'escala'
  | 'evolucao'
  | 'medicamento'
  | 'modelo'
  | 'procedimento'
  | 'protocolo'
  | 'vacina';

export type ContentType = CoreContentType | (string & {});

export type CategoryId = string;
export type PatientProfileId = string;
export type PatientProfileName = string;

export type Category = {
  id: CategoryId;
  name: string;
  icon: string;
  color: string;
};

export type ClinicalItem = {
  id: string;
  category_id: CategoryId;
  category_name?: string;
  category_color?: string;
  title: string;
  subtitle: string;
  content: string;
  type: ContentType;
  patient_profile: PatientProfileName | null;
  tags: string;
  is_featured: number;
};

export type PatientProfile = {
  id: PatientProfileId;
  title: PatientProfileName;
  summary: string;
};

export type RecentSearch = {
  id: number;
  query: string;
  created_at: string;
};

export type RecentItem = {
  id: number;
  item_id: string;
  viewed_at: string;
};
