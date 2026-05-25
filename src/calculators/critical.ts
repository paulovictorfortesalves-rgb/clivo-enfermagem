import type { CalculatorDefinition } from './types';

export const criticalCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-pam',
    groupId: 'criticos',
    title: 'PAM (Pressão Arterial Média)',
    subtitle: 'Pressão de perfusão tecidual a partir da PAS e PAD.',
    inputs: [
      {
        id: 'pas',
        label: 'Pressão sistólica',
        placeholder: '120',
        type: 'number',
        unit: 'mmHg'
      },
      {
        id: 'pad',
        label: 'Pressão diastólica',
        placeholder: '80',
        type: 'number',
        unit: 'mmHg'
      }
    ],
    compute: ({ pas: s, pad: d }) => {
      const pas = Number(s);
      const pad = Number(d);
      if (!pas || !pad) return null;
      if (pas <= 0 || pad <= 0 || pas <= pad) return null;
      const pam = (pas + 2 * pad) / 3;

      let classificacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';

      if (pam < 60) {
        classificacao = 'PAM baixa — hipoperfusão tecidual';
        tone = 'danger';
      } else if (pam < 65) {
        classificacao = 'Limite inferior — risco de hipoperfusão';
        tone = 'warning';
      } else if (pam <= 100) {
        classificacao = 'PAM adequada para perfusão';
        tone = 'success';
      } else {
        classificacao = 'PAM elevada — investigar hipertensão';
        tone = 'warning';
      }

      return {
        details: [
          { label: 'PAS', value: `${pas} mmHg` },
          { label: 'PAD', value: `${pad} mmHg` },
          { label: 'Classificação', value: classificacao }
        ],
        interpretation: `PAM de ${pam.toFixed(0)} mmHg. Alvo usual em pacientes críticos é ≥65 mmHg para perfusão de órgãos vitais.`,
        primary: pam.toFixed(0),
        tone,
        unit: 'mmHg'
      };
    },
    formula: 'PAM = (PAS + 2 × PAD) ÷ 3',
    howItWorks: 'A PAM é a pressão média durante o ciclo cardíaco, com peso maior para a diástole (que é mais longa). Reflete a pressão de perfusão dos órgãos.',
    whenToUse: 'UTI, choque, sepse, anestesia. Alvo terapêutico em diretrizes (Surviving Sepsis: PAM ≥65 mmHg).',
    notes: 'Em PA invasiva, a PAM é medida diretamente. Em hipertensos crônicos, considerar alvo individualizado mais alto.',
    tags: ['pam', 'pressão arterial', 'perfusão', 'choque', 'uti']
  },
  {
    id: 'calc-pao2-fio2',
    groupId: 'criticos',
    title: 'Relação PaO₂/FiO₂',
    subtitle: 'Diagnóstico e classificação de Síndrome do Desconforto Respiratório (SDRA).',
    inputs: [
      {
        hint: 'PaO₂ da gasometria arterial',
        id: 'pao2',
        label: 'PaO₂',
        placeholder: '90',
        type: 'number',
        unit: 'mmHg'
      },
      {
        hint: 'Fração inspirada de O₂ (decimal: 0.5 = 50%)',
        id: 'fio2',
        label: 'FiO₂',
        placeholder: '0.5',
        type: 'number',
        unit: '(0.21 a 1.0)'
      }
    ],
    compute: ({ pao2: p, fio2: f }) => {
      const pao2 = Number(p);
      const fio2 = Number(f);
      if (!pao2 || !fio2) return null;
      if (pao2 <= 0 || fio2 <= 0 || fio2 > 1) return null;
      const relacao = pao2 / fio2;

      let classificacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';

      if (relacao > 300) {
        classificacao = 'Normal / Sem SDRA';
        tone = 'success';
      } else if (relacao > 200) {
        classificacao = 'SDRA leve (Berlim)';
        tone = 'warning';
      } else if (relacao > 100) {
        classificacao = 'SDRA moderada (Berlim)';
        tone = 'danger';
      } else {
        classificacao = 'SDRA grave (Berlim)';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'PaO₂', value: `${pao2} mmHg` },
          { label: 'FiO₂', value: `${(fio2 * 100).toFixed(0)}%` },
          { label: 'Classificação', value: classificacao }
        ],
        interpretation: `Relação P/F de ${relacao.toFixed(0)}. ${classificacao}. Considerar estratégia ventilatória protetora.`,
        primary: relacao.toFixed(0),
        tone
      };
    },
    formula: 'P/F = PaO₂ (mmHg) ÷ FiO₂ (decimal)',
    howItWorks: 'A relação P/F mensura a eficiência da troca gasosa. Quanto menor a relação, maior a disfunção pulmonar e gravidade da SDRA pelos critérios de Berlim.',
    whenToUse: 'Diagnóstico de SDRA, monitorização de pacientes intubados e em VNI. Indicação de manobras de recrutamento e prona.',
    notes: 'Considerar SDRA se P/F ≤300 com PEEP ≥5 cmH₂O. Em SDRA grave (P/F ≤100), avaliar prona e ECMO.',
    tags: ['p/f', 'sdra', 'sara', 'pao2', 'fio2', 'berlim', 'vm']
  },
  {
    id: 'calc-choque-index',
    groupId: 'criticos',
    title: 'Choque Index (Allgöwer)',
    subtitle: 'Razão FC/PAS para triagem de choque hipovolêmico.',
    inputs: [
      {
        id: 'fc',
        label: 'Frequência cardíaca',
        placeholder: '120',
        type: 'number',
        unit: 'bpm'
      },
      {
        id: 'pas',
        label: 'Pressão sistólica',
        placeholder: '90',
        type: 'number',
        unit: 'mmHg'
      }
    ],
    compute: ({ fc: f, pas: p }) => {
      const fc = Number(f);
      const pas = Number(p);
      if (!fc || !pas || fc <= 0 || pas <= 0) return null;
      const ci = fc / pas;

      let classificacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';

      if (ci < 0.7) {
        classificacao = 'Normal (sem choque)';
        tone = 'success';
      } else if (ci < 1.0) {
        classificacao = 'Choque leve / compensado';
        tone = 'warning';
      } else if (ci < 1.4) {
        classificacao = 'Choque moderado — investigar';
        tone = 'danger';
      } else {
        classificacao = 'Choque grave — intervenção imediata';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'FC', value: `${fc} bpm` },
          { label: 'PAS', value: `${pas} mmHg` },
          { label: 'Classificação', value: classificacao }
        ],
        interpretation: `Choque Index de ${ci.toFixed(2)}. Valores ≥1,0 indicam alta probabilidade de choque, mesmo com PAS preservada.`,
        primary: ci.toFixed(2),
        tone
      };
    },
    formula: 'Choque Index = FC ÷ PAS',
    howItWorks: 'Razão simples entre frequência cardíaca e pressão sistólica. Detecta precocemente choque compensado, antes da queda da pressão.',
    whenToUse: 'Triagem em emergência, politrauma, sepse, hemorragia obstétrica e pós-operatório.',
    notes: 'O Choque Index Modificado (FC/PAM) tem maior acurácia em alguns estudos. Beta-bloqueadores podem mascarar a taquicardia.',
    tags: ['choque', 'shock index', 'hemorragia', 'sepse', 'triagem']
  }
];
