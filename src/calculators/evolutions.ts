import type { CalculatorDefinition } from './types';

export const evolutionGenerators: CalculatorDefinition[] = [
  {
    id: 'evolucao-adulto-clinica',
    groupId: 'evolucoes',
    title: 'Evolução Clínica e Cirúrgica',
    subtitle: 'Gerador automático de evolução para enfermaria.',
    inputs: [
      {
        id: 'consciencia',
        label: 'Nível de Consciência',
        type: 'select',
        options: [
          { label: 'Lúcido/Orientado', value: 'consciente, comunicativo e orientado em tempo e espaço' },
          { label: 'Confuso', value: 'consciente, porém desorientado e confuso' },
          { label: 'Sonolento', value: 'sonolento, despertando a estímulos' },
          { label: 'Sedado', value: 'sedado, sem resposta a chamados' }
        ]
      },
      {
        id: 'respiratorio',
        label: 'Padrão Respiratório',
        type: 'select',
        options: [
          { label: 'Ar Ambiente', value: 'eupneico em ar ambiente' },
          { label: 'Cateter Nasal', value: 'dispneico, em uso de cateter nasal de O₂' },
          { label: 'Máscara', value: 'em uso de máscara de O₂ com esforço leve' },
          { label: 'Traqueostomia', value: 'respirando espontaneamente via TQT' }
        ]
      },
      {
        id: 'acesso',
        label: 'Acesso Venoso',
        type: 'select',
        options: [
          { label: 'Sem acesso', value: 'sem acessos venosos no momento' },
          { label: 'Periférico Salinizado', value: 'mantém AVP salinizado, sem sinais flogísticos' },
          { label: 'Periférico em Uso', value: 'mantém AVP em uso, infundindo hidratação/medicação' },
          { label: 'Acesso Central', value: 'com CVC pérvio e curativo limpo e seco' }
        ]
      },
      {
        id: 'dor',
        label: 'Queixa de Dor',
        type: 'select',
        options: [
          { label: 'Nega dor', value: 'nega queixas álgicas' },
          { label: 'Dor Leve', value: 'refere dor leve (EVA 1-3), medicado conforme prescrição' },
          { label: 'Dor Moderada', value: 'refere dor moderada (EVA 4-6), medicado e em observação' },
          { label: 'Dor Intensa', value: 'refere dor intensa (EVA 7-10), comunicado equipe médica' }
        ]
      },
      {
        id: 'diurese',
        label: 'Diurese',
        type: 'select',
        options: [
          { label: 'Espontânea', value: 'diurese espontânea presente no período' },
          { label: 'Sonda Vesical (SVD)', value: 'diurese via SVD, aspecto claro e volume adequado' },
          { label: 'Ausente', value: 'diurese ausente até o momento' },
          { label: 'Fralda', value: 'diurese presente em fralda' }
        ]
      },
      {
        id: 'evacuacao',
        label: 'Evacuação',
        type: 'select',
        options: [
          { label: 'Presente', value: 'evacuação presente' },
          { label: 'Ausente', value: 'evacuação ausente no período' },
          { label: 'Diarreia', value: 'episódios de fezes líquidas' },
          { label: 'Ostomia', value: 'eliminações presentes via bolsa de colostomia/ileostomia' }
        ]
      }
    ],
    compute: (values) => {
      const { consciencia, respiratorio, acesso, dor, diurese, evacuacao } = values;
      if (!consciencia || !respiratorio || !acesso || !dor || !diurese || !evacuacao) return null;
      
      const texto = `Paciente encontra-se em leito, ${consciencia}. Apresenta-se ${respiratorio}. Ao exame: ${acesso}. Durante o período, ${dor}. Aceitação alimentar e hidratação mantidas conforme prescrição. Sobre eliminações: ${diurese} e ${evacuacao}. Segue sob cuidados da equipe de enfermagem, sinais vitais aferidos e registrados na folha de controle.`;
      
      return {
        primary: 'Texto Gerado!',
        interpretation: texto,
        tone: 'success'
      };
    },
    tags: ['evolucao', 'clinica', 'cirurgica', 'adulto']
  },
  {
    id: 'evolucao-adulto-uti',
    groupId: 'evolucoes',
    title: 'Evolução de Paciente Crítico (UTI)',
    subtitle: 'Gerador automático para terapia intensiva.',
    inputs: [
      {
        id: 'consciencia',
        label: 'Neurológico',
        type: 'select',
        options: [
          { label: 'Alerta/Orientado', value: 'lúcido, alerta e orientado' },
          { label: 'Sedação Leve (RASS -2)', value: 'sob sedação leve (RASS -2), despertando ao chamado' },
          { label: 'Sedação Profunda (RASS -5)', value: 'sob sedação profunda (RASS -5), sem resposta' },
          { label: 'Coma', value: 'comatoso, pupilas isocóricas e reativas' }
        ]
      },
      {
        id: 'respiratorio',
        label: 'Suporte Respiratório',
        type: 'select',
        options: [
          { label: 'Ventilação Mecânica (TOT)', value: 'em VMI via tubo orotraqueal, acoplado ao respirador' },
          { label: 'Ventilação Mecânica (TQT)', value: 'em VMI via traqueostomia' },
          { label: 'VNI', value: 'em uso de VNI intermitente com boa adaptação' },
          { label: 'Cateter/Máscara O2', value: 'em suporte de O₂' },
          { label: 'Ar Ambiente', value: 'eupneico em ar ambiente' }
        ]
      },
      {
        id: 'hemodinamica',
        label: 'Hemodinâmica',
        type: 'select',
        options: [
          { label: 'Estável s/ DVA', value: 'hemodinamicamente estável, sem uso de drogas vasoativas' },
          { label: 'Noradrenalina', value: 'hemodinâmica mantida às custas de Noradrenalina' },
          { label: 'DVA Desmame', value: 'em desmame de drogas vasoativas, PA limítrofe' },
          { label: 'Instável', value: 'instável hemodinamicamente, taquicárdico e hipotenso' }
        ]
      },
      {
        id: 'acesso',
        label: 'Acesso e Dispositivos',
        type: 'select',
        options: [
          { label: 'CVC e SNE', value: 'com CVC em perviedade e dieta via SNE' },
          { label: 'AVP e SNE', value: 'com AVP funcionante e SNE para dieta' },
          { label: 'Apenas CVC', value: 'com CVC para infusões, dieta zero' },
          { label: 'CVC e SNG (Aberto)', value: 'com CVC pérvio e SNG aberta em drenagem' }
        ]
      },
      {
        id: 'eliminacoes',
        label: 'Eliminações',
        type: 'select',
        options: [
          { label: 'SVD e Evacuação', value: 'diurese por SVD com débito adequado e evacuação presente' },
          { label: 'SVD apenas', value: 'diurese por SVD, evacuação ausente no período' },
          { label: 'Anúrico', value: 'anúrico, em terapia de substituição renal (Hemodiálise)' },
          { label: 'Fralda', value: 'eliminações em fralda' }
        ]
      }
    ],
    compute: (values) => {
      const { consciencia, respiratorio, hemodinamica, acesso, eliminacoes } = values;
      if (!consciencia || !respiratorio || !hemodinamica || !acesso || !eliminacoes) return null;
      
      const texto = `Paciente mantido em leito de UTI, ${consciencia}. Apresenta-se ${respiratorio}. Avaliação cardiovascular: ${hemodinamica}. Em uso de dispositivos invasivos: ${acesso}. Apresenta ${eliminacoes}. Banhos e mudanças de decúbito realizados conforme protocolo. Segue sob monitorização contínua e cuidados intensivos da enfermagem.`;
      
      return {
        primary: 'Evolução Pronta!',
        interpretation: texto,
        tone: 'success'
      };
    },
    tags: ['evolucao', 'uti', 'critico', 'adulto']
  }
];
