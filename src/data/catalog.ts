import { Category, PatientProfile } from '../types/content';

export const catalogCategories: Category[] = [
  { id: 'evolucoes', name: 'Evoluções', icon: 'EV', color: '#3B82F6' },
  { id: 'admissoes', name: 'Admissões', icon: 'AD', color: '#49D3A0' },
  { id: 'altas', name: 'Altas', icon: 'AL', color: '#F1D58A' },
  { id: 'anotacoes', name: 'Anotações', icon: 'AN', color: '#93C5FD' },
  { id: 'calculadoras', name: 'Calculadoras', icon: 'CA', color: '#D6A84F' },
  { id: 'escalas', name: 'Escalas', icon: 'ES', color: '#A78BFA' },
  { id: 'procedimentos', name: 'Procedimentos', icon: 'PR', color: '#38BDF8' },
  { id: 'medicamentos', name: 'Medicamentos', icon: 'ME', color: '#14B8A6' },
  { id: 'protocolos', name: 'Protocolos', icon: 'PT', color: '#F87171' },
  { id: 'vacinacao', name: 'Vacinação', icon: 'VC', color: '#22C55E' },
  { id: 'exames', name: 'Exames', icon: 'EX', color: '#14B8A6' },
  { id: 'diagnosticos', name: 'Diagnósticos e Condutas', icon: 'DC', color: '#10B981' }
];

export const categorySummaries: Record<string, string> = {
  evolucoes: 'Evoluções por perfil e contexto clínico.',
  admissoes: 'Roteiros de admissão para iniciar o cuidado.',
  altas: 'Registros e orientações para saída segura.',
  anotacoes: 'Anotações rápidas e registros pontuais.',
  calculadoras: 'Cálculos clínicos e fórmulas de apoio.',
  escalas: 'Pontuações e critérios de avaliação.',
  procedimentos: 'Passos essenciais de técnicas frequentes.',
  medicamentos: 'Consulta local para preparo e cuidados.',
  protocolos: 'Condutas resumidas para situações comuns.',
  vacinacao: 'Calendário vacinal, doses, atrasos e orientações.',
  exames: 'Guias rápidos para entender resultados, valores de referência e cuidados.',
  diagnosticos: 'Raciocínio rápido para avaliação, intervenção e registro de enfermagem.'
};

export const patientProfiles: PatientProfile[] = [
  {
    id: 'rn',
    title: 'RN',
    summary: 'Evolução, amamentação e sinais de alerta.'
  },
  {
    id: 'gestante',
    title: 'Gestante',
    summary: 'IG, DUM, queixas comuns e observações.'
  },
  {
    id: 'puerpera',
    title: 'Puérpera',
    summary: 'Pós-parto, lóquios, dor e aleitamento.'
  },
  {
    id: 'crianca',
    title: 'Criança',
    summary: 'Avaliação inicial, sinais vitais e cuidados.'
  },
  {
    id: 'adulto',
    title: 'Adulto',
    summary: 'Rotina clínica, escalas e medicações.'
  },
  {
    id: 'idoso',
    title: 'Idoso',
    summary: 'Risco, segurança, pele e funcionalidade.'
  },
  {
    id: 'outro',
    title: 'Outro',
    summary: 'Registros gerais e outros perfis de paciente.'
  }
];
