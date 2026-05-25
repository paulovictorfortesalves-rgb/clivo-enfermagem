import type { CalculatorDefinition } from './types';

export const antropometricCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-imc',
    groupId: 'antropometria',
    title: 'IMC (Índice de Massa Corporal)',
    subtitle: 'Classificação do estado nutricional em adultos.',
    inputs: [
      {
        id: 'peso',
        label: 'Peso',
        placeholder: '70',
        type: 'number',
        unit: 'kg'
      },
      {
        id: 'altura',
        label: 'Altura',
        placeholder: '1.70',
        type: 'number',
        unit: 'm'
      }
    ],
    compute: ({ peso: p, altura: a }) => {
      const peso = Number(p);
      const altura = Number(a);
      if (!peso || !altura || peso <= 0 || altura <= 0) return null;
      const alturaMetros = altura > 3 ? altura / 100 : altura;
      const imc = peso / (alturaMetros * alturaMetros);
      let classificacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'default';

      if (imc < 18.5) {
        classificacao = 'Baixo peso';
        tone = 'warning';
      } else if (imc < 25) {
        classificacao = 'Peso normal';
        tone = 'success';
      } else if (imc < 30) {
        classificacao = 'Sobrepeso';
        tone = 'warning';
      } else if (imc < 35) {
        classificacao = 'Obesidade grau I';
        tone = 'danger';
      } else if (imc < 40) {
        classificacao = 'Obesidade grau II';
        tone = 'danger';
      } else {
        classificacao = 'Obesidade grau III (mórbida)';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'Classificação', value: classificacao },
          { label: 'Peso', value: `${peso} kg` },
          { label: 'Altura', value: `${alturaMetros.toFixed(2)} m` }
        ],
        interpretation: `IMC de ${imc.toFixed(1)} indica ${classificacao.toLowerCase()}. Padrão OMS para adultos.`,
        primary: imc.toFixed(1),
        tone,
        unit: 'kg/m²'
      };
    },
    formula: 'IMC = Peso (kg) ÷ Altura² (m²)',
    howItWorks: 'Razão entre peso e altura ao quadrado, padronizada pela OMS para classificar o estado nutricional. Não diferencia massa muscular de gordura.',
    whenToUse: 'Triagem nutricional em adultos. Avaliação de risco metabólico, cardiovascular e cirúrgico.',
    notes: 'Em idosos, gestantes, atletas e crianças, usar curvas específicas. IMC não substitui exame clínico ou bioimpedância.',
    tags: ['imc', 'nutrição', 'obesidade', 'oms']
  },
  {
    id: 'calc-peso-ideal',
    groupId: 'antropometria',
    title: 'Peso Ideal (Robinson)',
    subtitle: 'Estimativa do peso corporal ideal por sexo e altura.',
    inputs: [
      {
        id: 'altura',
        label: 'Altura',
        placeholder: '170',
        type: 'number',
        unit: 'cm'
      },
      {
        id: 'sexo',
        label: 'Sexo biológico',
        options: [
          { label: 'Masculino', value: 1 },
          { label: 'Feminino', value: 2 }
        ],
        type: 'select'
      }
    ],
    compute: ({ altura: a, sexo: s }) => {
      const altura = Number(a);
      const sexo = Number(s);
      if (!altura || !sexo || altura <= 0) return null;
      const alturaCm = altura < 3 ? altura * 100 : altura;
      if (alturaCm < 152) {
        return {
          interpretation: 'A fórmula de Robinson é validada para alturas ≥152 cm (5 pés). Para estaturas menores, usar curva específica.',
          primary: '—',
          tone: 'warning'
        };
      }
      const polegadasAcima5pes = (alturaCm - 152.4) / 2.54;
      const base = sexo === 1 ? 52 : 49;
      const incremento = sexo === 1 ? 1.9 : 1.7;
      const pesoIdeal = base + incremento * polegadasAcima5pes;
      return {
        details: [
          { label: 'Altura', value: `${alturaCm} cm` },
          { label: 'Sexo', value: sexo === 1 ? 'Masculino' : 'Feminino' },
          { label: 'Fórmula', value: 'Robinson (1983)' }
        ],
        interpretation: `Peso ideal estimado: ${pesoIdeal.toFixed(1)} kg. Usar para cálculo de volume corrente, doses ajustadas e nutrição em obesos.`,
        primary: pesoIdeal.toFixed(1),
        tone: 'success',
        unit: 'kg'
      };
    },
    formula: 'H: 52 kg + 1.9 kg × (polegadas >152.4 cm) | M: 49 kg + 1.7 kg × (polegadas >152.4 cm)',
    howItWorks: 'Calcula o peso teórico a partir da altura, descontando o limite de 5 pés (152,4 cm) e somando incrementos por polegada acima desse valor.',
    whenToUse: 'Ajuste de doses em obesos, cálculo de volume corrente na VM (6 mL/kg de peso ideal), nutrição parenteral.',
    notes: 'Outras fórmulas: Devine, Hamwi e Miller. Em pacientes com amputações, ajustar conforme membro ausente.',
    tags: ['peso ideal', 'robinson', 'volume corrente', 'vm']
  },
  {
    id: 'calc-superficie-corporal',
    groupId: 'antropometria',
    title: 'Superfície Corporal (Mosteller)',
    subtitle: 'Cálculo de SC para dosagem de quimioterápicos e drogas.',
    inputs: [
      {
        id: 'peso',
        label: 'Peso',
        placeholder: '70',
        type: 'number',
        unit: 'kg'
      },
      {
        id: 'altura',
        label: 'Altura',
        placeholder: '170',
        type: 'number',
        unit: 'cm'
      }
    ],
    compute: ({ peso: p, altura: a }) => {
      const peso = Number(p);
      const altura = Number(a);
      if (!peso || !altura || peso <= 0 || altura <= 0) return null;
      const alturaCm = altura < 3 ? altura * 100 : altura;
      const sc = Math.sqrt((peso * alturaCm) / 3600);
      return {
        details: [
          { label: 'Peso', value: `${peso} kg` },
          { label: 'Altura', value: `${alturaCm} cm` },
          { label: 'Fórmula', value: 'Mosteller' }
        ],
        interpretation: `Superfície corporal estimada de ${sc.toFixed(2)} m². Usar conforme prescrição quimioterápica ou ajuste de medicação.`,
        primary: sc.toFixed(2),
        tone: 'success',
        unit: 'm²'
      };
    },
    formula: 'SC (m²) = √((Peso × Altura em cm) ÷ 3600)',
    howItWorks: 'Fórmula de Mosteller (1987), considerada padrão para dosagem em oncologia. Mais simples que DuBois e com acurácia similar.',
    whenToUse: 'Quimioterapia, cardiologia (índice cardíaco), pediatria e ajustes de drogas dosadas por m².',
    notes: 'Em pediatria, a SC normalmente varia: RN 0,25 m²; lactente 0,5 m²; criança 1,0 m²; adulto 1,5-2,0 m².',
    tags: ['superfície corporal', 'mosteller', 'quimio', 'sc']
  }
];
