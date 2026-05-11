import type { CalculatorDefinition } from './types';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function todayUTC() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function dateFromYMD(year: number, month: number, day: number) {
  return Date.UTC(year, month - 1, day);
}

function formatDate(ms: number) {
  const d = new Date(ms);
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export const obstetricCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-idade-gestacional',
    groupId: 'obstetrica',
    title: 'Idade Gestacional por DUM',
    subtitle: 'Cálculo da IG em semanas e dias a partir da DUM.',
    inputs: [
      {
        hint: 'Data da Última Menstruação (DD/MM/AAAA)',
        id: 'dum',
        label: 'DUM',
        placeholder: 'DD/MM/AAAA',
        type: 'date'
      }
    ],
    compute: (values) => {
      const dumStr = values.dum as string;
      if (!dumStr || dumStr.length !== 10) return null;
      const parts = dumStr.split('/');
      if (parts.length !== 3) return null;
      const dia = parseInt(parts[0], 10);
      const mes = parseInt(parts[1], 10);
      const ano = parseInt(parts[2], 10);
      
      if (dia < 1 || dia > 31 || mes < 1 || mes > 12 || ano < 1900) return null;
      const dum = dateFromYMD(ano, mes, dia);
      const hoje = todayUTC();
      if (dum > hoje) {
        return {
          interpretation: 'Data informada está no futuro. Conferir DUM.',
          primary: '—',
          tone: 'danger'
        };
      }
      const diasTotais = Math.floor((hoje - dum) / MS_PER_DAY);
      const semanas = Math.floor(diasTotais / 7);
      const dias = diasTotais % 7;

      let trimestre = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';
      if (semanas < 14) trimestre = '1º trimestre';
      else if (semanas < 28) trimestre = '2º trimestre';
      else if (semanas < 42) trimestre = '3º trimestre';
      else {
        trimestre = 'Pós-termo';
        tone = 'danger';
      }

      if (semanas >= 37 && semanas < 42) tone = 'success';
      else if (semanas >= 34 && semanas < 37) tone = 'warning';
      else if (semanas < 34 && semanas >= 28) tone = 'warning';
      else if (semanas < 28) tone = 'warning';

      return {
        details: [
          { label: 'DUM', value: formatDate(dum) },
          { label: 'Trimestre', value: trimestre },
          { label: 'Total de dias', value: `${diasTotais} dias` }
        ],
        interpretation: `${semanas} semanas e ${dias} dias de gestação a partir da DUM. Confirmar com USG de primeiro trimestre quando disponível.`,
        primary: `${semanas}s ${dias}d`,
        tone
      };
    },
    formula: 'IG = (Data atual − DUM) ÷ 7 dias',
    howItWorks: 'Calcula a diferença em dias entre a data atual e o primeiro dia da última menstruação. Divide por 7 para obter semanas completas + dias restantes.',
    whenToUse: 'Pré-natal de baixo e alto risco, admissão obstétrica, classificação de prematuridade e termo.',
    notes: 'A IG por DUM pode estar errada se ciclos irregulares. USG de 1º trimestre (até 13s6d) é o padrão-ouro.',
    tags: ['idade gestacional', 'ig', 'dum', 'obstetrícia', 'pré-natal']
  },
  {
    id: 'calc-dpp',
    groupId: 'obstetrica',
    title: 'DPP (Naegele)',
    subtitle: 'Data Provável do Parto a partir da DUM.',
    inputs: [
      {
        hint: 'Data da Última Menstruação (DD/MM/AAAA)',
        id: 'dum',
        label: 'DUM',
        placeholder: 'DD/MM/AAAA',
        type: 'date'
      }
    ],
    compute: (values) => {
      const dumStr = values.dum as string;
      if (!dumStr || dumStr.length !== 10) return null;
      const parts = dumStr.split('/');
      if (parts.length !== 3) return null;
      const dia = parseInt(parts[0], 10);
      const mes = parseInt(parts[1], 10);
      const ano = parseInt(parts[2], 10);

      if (dia < 1 || dia > 31 || mes < 1 || mes > 12 || ano < 1900) return null;

      const date = new Date(Date.UTC(ano, mes - 1, dia));
      date.setUTCDate(date.getUTCDate() + 7);
      date.setUTCMonth(date.getUTCMonth() - 3);
      date.setUTCFullYear(date.getUTCFullYear() + 1);

      const dumMs = dateFromYMD(ano, mes, dia);
      const dppMs = date.getTime();
      const hoje = todayUTC();
      const diasRestantes = Math.round((dppMs - hoje) / MS_PER_DAY);

      let restanteTexto = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';
      if (diasRestantes > 0) {
        restanteTexto = `${diasRestantes} dias até a DPP`;
      } else if (diasRestantes === 0) {
        restanteTexto = 'DPP hoje';
        tone = 'warning';
      } else {
        restanteTexto = `${Math.abs(diasRestantes)} dias após a DPP`;
        tone = 'warning';
      }

      return {
        details: [
          { label: 'DUM', value: formatDate(dumMs) },
          { label: 'Status', value: restanteTexto },
          { label: 'Regra', value: '+7 dias, −3 meses, +1 ano' }
        ],
        interpretation: 'A DPP corresponde a 40 semanas a partir da DUM. Considera parto a termo entre 37 e 41 semanas.',
        primary: formatDate(dppMs),
        tone
      };
    },
    formula: 'DPP = DUM + 7 dias − 3 meses + 1 ano',
    howItWorks: 'Regra de Naegele: soma 7 dias, subtrai 3 meses e adiciona 1 ano à DUM, assumindo ciclo regular de 28 dias com ovulação no 14º dia.',
    whenToUse: 'Pré-natal, planejamento de partos eletivos, indução, cesárea programada.',
    notes: 'Em ciclos longos, somar dias adicionais à DUM antes de aplicar Naegele. USG do 1º trimestre é mais acurada que Naegele.',
    tags: ['dpp', 'naegele', 'data parto', 'obstetrícia']
  }
];
