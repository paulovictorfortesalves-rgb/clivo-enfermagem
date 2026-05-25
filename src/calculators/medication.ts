import type { CalculatorDefinition } from './types';

export const medicationCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-gotejamento',
    groupId: 'medicacao',
    title: 'Gotejamento (macrogotas)',
    subtitle: 'Cálculo de gotas/min para equipo padrão (20 gotas/mL).',
    inputs: [
      {
        hint: 'Volume prescrito a infundir',
        id: 'volume',
        label: 'Volume total',
        placeholder: '500',
        type: 'number',
        unit: 'mL'
      },
      {
        hint: 'Tempo prescrito de infusão',
        id: 'tempo',
        label: 'Tempo de infusão',
        placeholder: '4',
        type: 'number',
        unit: 'horas'
      }
    ],
    compute: ({ volume: v, tempo: t }) => {
      const volume = Number(v);
      const tempo = Number(t);
      if (!volume || !tempo || volume <= 0 || tempo <= 0) return null;
      const minutos = tempo * 60;
      const gotas = (volume * 20) / minutos;
      const arredondado = Math.round(gotas);
      return {
        details: [
          { label: 'Volume', value: `${volume} mL` },
          { label: 'Tempo', value: `${tempo} h (${minutos} min)` },
          { label: 'Fator do equipo', value: '20 gotas/mL' }
        ],
        interpretation: `Conferir prescrição, equipo (20 gtt/mL padrão), acesso venoso e velocidade ajustada. Resultado: ${arredondado} gotas/min.`,
        primary: `${arredondado}`,
        tone: 'success',
        unit: 'gotas/min'
      };
    },
    formula: 'Gotas/min = (Volume em mL × 20 gotas/mL) ÷ Tempo em minutos',
    howItWorks: 'O equipo macrogotas padrão libera 20 gotas para cada 1 mL. A fórmula converte o volume prescrito e o tempo total em gotas por minuto, que é a velocidade visualizada no equipo manual.',
    whenToUse: 'Infusão venosa por equipo manual macrogotas (20 gtt/mL). Hidratação, antibióticos, soroterapia e medicamentos diluídos em volume conhecido.',
    notes: 'Em equipos de outras marcas, conferir o fator (15, 20, 60 gtt/mL). Para microgotas, use a calculadora específica.',
    tags: ['gotejamento', 'macrogotas', 'infusão', 'equipo']
  },
  {
    id: 'calc-microgotejamento',
    groupId: 'medicacao',
    title: 'Microgotejamento',
    subtitle: 'Cálculo em microgotas/min (60 mcgtt/mL).',
    inputs: [
      {
        id: 'volume',
        label: 'Volume total',
        placeholder: '250',
        type: 'number',
        unit: 'mL'
      },
      {
        id: 'tempo',
        label: 'Tempo de infusão',
        placeholder: '6',
        type: 'number',
        unit: 'horas'
      }
    ],
    compute: ({ volume: v, tempo: t }) => {
      const volume = Number(v);
      const tempo = Number(t);
      if (!volume || !tempo || volume <= 0 || tempo <= 0) return null;
      const minutos = tempo * 60;
      const microgotas = (volume * 60) / minutos;
      const arredondado = Math.round(microgotas);
      const mlPorHora = Math.round(volume / tempo);
      return {
        details: [
          { label: 'Volume', value: `${volume} mL` },
          { label: 'Tempo', value: `${tempo} h` },
          { label: 'Equivalente em bomba', value: `${mlPorHora} mL/h` }
        ],
        interpretation: 'Em microgotas, 1 mL/h corresponde a 1 mcgtt/min. Útil em pediatria e infusão lenta de pequenos volumes.',
        primary: `${arredondado}`,
        tone: 'success',
        unit: 'microgotas/min'
      };
    },
    formula: 'Microgotas/min = (Volume em mL × 60) ÷ Tempo em minutos',
    howItWorks: 'O equipo microgotas libera 60 microgotas por mL. Por isso, microgotas/min = mL/h, o que simplifica o controle em pequenos volumes e em pediatria.',
    whenToUse: 'Infusão pediátrica, neonatal, drogas vasoativas ou volume pequeno com necessidade de precisão.',
    tags: ['microgotas', 'pediátrica', 'infusão', 'bomba']
  },
  {
    id: 'calc-dose-peso',
    groupId: 'medicacao',
    title: 'Dose por peso',
    subtitle: 'Calcula a dose total a partir de mg/kg e peso.',
    inputs: [
      {
        id: 'doseKg',
        label: 'Dose prescrita',
        placeholder: '10',
        type: 'number',
        unit: 'mg/kg'
      },
      {
        id: 'peso',
        label: 'Peso do paciente',
        placeholder: '70',
        type: 'number',
        unit: 'kg'
      }
    ],
    compute: ({ doseKg: d, peso: p }) => {
      const doseKg = Number(d);
      const peso = Number(p);
      if (!doseKg || !peso || doseKg <= 0 || peso <= 0) return null;
      const total = doseKg * peso;
      return {
        details: [
          { label: 'Dose prescrita', value: `${doseKg} mg/kg` },
          { label: 'Peso', value: `${peso} kg` }
        ],
        interpretation: 'Conferir prescrição, apresentação do medicamento, via, intervalo e dose máxima preconizada.',
        primary: total.toFixed(total < 10 ? 2 : 1),
        tone: 'success',
        unit: 'mg/dose'
      };
    },
    formula: 'Dose total (mg) = Dose por kg × Peso',
    howItWorks: 'Multiplica a dose prescrita (em mg/kg) pelo peso real ou peso ideal do paciente, conforme orientação médica.',
    whenToUse: 'Antibióticos, antiepilépticos, sedativos e medicações pediátricas calculadas por peso.',
    notes: 'Em obesidade mórbida, considerar peso ideal ou peso corrigido conforme protocolo do medicamento.',
    tags: ['dose', 'peso', 'mg/kg', 'pediátrica']
  },
  {
    id: 'calc-diluicao',
    groupId: 'medicacao',
    title: 'Diluição (Regra de Três)',
    subtitle: 'Quantos mL aspirar para obter a dose desejada.',
    inputs: [
      {
        hint: 'Quantidade total na ampola/frasco',
        id: 'doseAmpola',
        label: 'Dose total na ampola',
        placeholder: '500',
        type: 'number',
        unit: 'mg'
      },
      {
        id: 'volumeAmpola',
        label: 'Volume total na ampola',
        placeholder: '10',
        type: 'number',
        unit: 'mL'
      },
      {
        hint: 'Dose prescrita pelo médico',
        id: 'doseDesejada',
        label: 'Dose desejada',
        placeholder: '250',
        type: 'number',
        unit: 'mg'
      }
    ],
    compute: ({ doseAmpola: dA, volumeAmpola: vA, doseDesejada: dD }) => {
      const doseAmpola = Number(dA);
      const volumeAmpola = Number(vA);
      const doseDesejada = Number(dD);
      if (!doseAmpola || !volumeAmpola || !doseDesejada) return null;
      if (doseAmpola <= 0 || volumeAmpola <= 0 || doseDesejada <= 0) return null;
      const volumeAspirar = (doseDesejada * volumeAmpola) / doseAmpola;
      const concentracao = doseAmpola / volumeAmpola;
      return {
        details: [
          { label: 'Concentração', value: `${concentracao.toFixed(1)} mg/mL` },
          { label: 'Dose desejada', value: `${doseDesejada} mg` }
        ],
        interpretation: `Aspirar ${volumeAspirar.toFixed(2)} mL da ampola para administrar ${doseDesejada} mg.`,
        primary: volumeAspirar.toFixed(2),
        tone: 'success',
        unit: 'mL'
      };
    },
    formula: 'Volume = (Dose desejada × Volume da ampola) ÷ Dose total da ampola',
    howItWorks: 'Aplica regra de três simples para descobrir quantos mL contêm a dose desejada.',
    whenToUse: 'Quando a ampola tem dose total diferente da prescrita e é preciso aspirar uma fração.',
    notes: 'Após aspirar, completar a diluição final conforme bula (SF 0.9% ou SG 5%). Conferir compatibilidade.',
    tags: ['diluição', 'regra de três', 'ampola', 'aspirar']
  }
];
