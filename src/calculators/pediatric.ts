import type { CalculatorDefinition } from './types';

export const pediatricCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-holliday-segar',
    groupId: 'pediatrica',
    title: 'Holliday-Segar (Manutenção Hídrica)',
    subtitle: 'Necessidade hídrica diária por peso (pediátrico).',
    inputs: [
      {
        id: 'peso',
        label: 'Peso da criança',
        placeholder: '15',
        type: 'number',
        unit: 'kg'
      }
    ],
    compute: ({ peso: p }) => {
      const peso = Number(p);
      if (!peso || peso <= 0) return null;

      let dia = 0;
      if (peso <= 10) {
        dia = peso * 100;
      } else if (peso <= 20) {
        dia = 1000 + (peso - 10) * 50;
      } else {
        dia = 1500 + (peso - 20) * 20;
      }

      const hora = dia / 24;
      const mlHora = Math.round(hora);

      return {
        details: [
          { label: 'Necessidade/dia', value: `${Math.round(dia)} mL/24h` },
          { label: 'Equivalente/hora', value: `${mlHora} mL/h` },
          { label: 'Peso', value: `${peso} kg` }
        ],
        interpretation: 'Aplicar como manutenção basal. Em desidratação, soma-se o déficit; em febre ou perdas, soma-se reposição adicional.',
        primary: `${mlHora}`,
        tone: 'success',
        unit: 'mL/h'
      };
    },
    formula: '0-10 kg: 100 mL/kg | 10-20 kg: 1000 + 50 mL/kg acima de 10 | >20 kg: 1500 + 20 mL/kg acima de 20',
    howItWorks: 'Holliday-Segar (1957) estima a necessidade hídrica diária por peso em pediatria, usado em terapia de manutenção EV.',
    whenToUse: 'Crianças em jejum, internadas, com perdas controladas. Hidratação venosa de manutenção.',
    notes: 'Em RN <10 dias, neonatos pré-termo e cardiopatas, usar protocolos específicos. Reavaliar conforme balanço, diurese e peso.',
    tags: ['holliday-segar', 'pediatria', 'manutenção', 'hidratação']
  },
  {
    id: 'calc-dose-pediatrica',
    groupId: 'pediatrica',
    title: 'Dose Pediátrica por Peso',
    subtitle: 'Dose por kg e quantidade por tomada.',
    inputs: [
      {
        id: 'doseKg',
        label: 'Dose prescrita',
        placeholder: '15',
        type: 'number',
        unit: 'mg/kg/dia'
      },
      {
        id: 'peso',
        label: 'Peso da criança',
        placeholder: '12',
        type: 'number',
        unit: 'kg'
      },
      {
        id: 'tomadas',
        label: 'Tomadas por dia',
        placeholder: '3',
        type: 'number'
      }
    ],
    compute: ({ doseKg: d, peso: p, tomadas: t }) => {
      const doseKg = Number(d);
      const peso = Number(p);
      const tomadas = Number(t);
      if (!doseKg || !peso || !tomadas) return null;
      if (doseKg <= 0 || peso <= 0 || tomadas <= 0) return null;
      const doseDiaria = doseKg * peso;
      const dosePorTomada = doseDiaria / tomadas;

      return {
        details: [
          { label: 'Dose diária', value: `${doseDiaria.toFixed(1)} mg/24h` },
          { label: 'Tomadas', value: `${tomadas}x/dia` },
          { label: 'Intervalo', value: `${Math.round(24 / tomadas)}/${Math.round(24 / tomadas)} h` }
        ],
        interpretation: `Administrar ${dosePorTomada.toFixed(2)} mg por tomada (${tomadas}x/dia). Conferir dose máxima diária e apresentação.`,
        primary: dosePorTomada.toFixed(2),
        tone: 'success',
        unit: 'mg/dose'
      };
    },
    formula: 'Dose/tomada = (Dose por kg × Peso) ÷ Número de tomadas',
    howItWorks: 'Multiplica dose por kg pelo peso e divide pelo número de tomadas para obter a dose por administração.',
    whenToUse: 'Prescrição pediátrica de antibióticos, antitérmicos, sintomáticos e qualquer droga calculada por kg.',
    notes: 'Nunca ultrapassar a dose adulta. Conferir bula, protocolo do serviço e formulação disponível (xarope, comprimido, gotas).',
    tags: ['dose pediátrica', 'mg/kg', 'tomada', 'pediatria']
  }
];
