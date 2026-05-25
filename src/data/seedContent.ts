import {
  catalogCategories,
  categorySummaries,
  patientProfiles
} from './catalog';
import { admissoesContent } from './admissoes';
import { anotacoesContent } from './anotacoes';
import { altasContent } from './altas';
import { legacyMedicationItemIds, medicationClinicalItems } from './medications.seed';
import { vaccinationClinicalItems } from './vaccination.seed';
import { ClinicalItem } from '../types/content';
import { ContentPack } from '../types/contentPack';

export { categorySummaries, patientProfiles };

export const seedCategories = catalogCategories;

export const seedItems: ClinicalItem[] = [
  {
    id: 'evolucao-adulto-clinica',
    type: 'evolucao',
    category_id: 'evolucoes',
    patient_profile: 'adulto',
    title: 'Evolução Clínica Médica e Cirúrgica',
    subtitle: 'Modelo e gerador padrão ouro para enfermarias gerais.',
    content: `
Quando usar:
Na evolução diária de pacientes internados em setores de clínica médica ou cirúrgica.

O que observar:
- Nível de consciência e orientação.
- Queixas principais (dor, dispneia, náuseas).
- Padrão respiratório e uso de dispositivos de oxigênio.
- Presença de dispositivos invasivos (Acessos venosos, sondas, drenos).
- Integridade da pele e curativos operatórios.
- Eliminações fisiológicas.

Modelo base:
Data e Hora. Paciente no Xº dia de internação hospitalar (ou Xº DPO de cirurgia Y). Encontra-se consciente, orientado em tempo e espaço, comunicativo. Apresenta-se eupneico em ar ambiente. Refere queixa de dor [local] de intensidade [X], medicado conforme prescrição. Ao exame físico: normocorado, hidratado, afebril. Tórax simétrico, murmúrio vesicular presente sem ruídos adventícios. Abdome [flácido/tenso], [indolor/doloroso] à palpação, ruídos hidroaéreos presentes. Mantém acesso venoso [periférico/central] em [local], pérvio, sem sinais flogísticos. Curativo em incisão operatória limpo e seco. Diurese [espontânea/SVD] de aspecto claro. Evacuações [presentes/ausentes]. Segue sob cuidados da equipe de enfermagem. Assinatura e Coren.

Exemplo preenchido:
12/05/2026 08:00 - Paciente no 2º DPO de colecistectomia. Encontra-se consciente, orientado, comunicativo. Eupneico em ar ambiente. Refere dor leve em região abdominal. Normocorado, hidratado. Abdome flácido, RHA presentes, curativo cirúrgico limpo e seco. Mantém AVP em MSE salinizado. Diurese espontânea. Evacuação ausente. Segue sob cuidados de enfermagem. Enf. Maria Silva COREN-XX 12345.

Erros comuns:
- Omitir a data e hora do registro.
- Usar termos subjetivos como "paciente passou bem".
- Não registrar intercorrências e condutas tomadas.
    `,
    tags: 'evolucao,adulto,clinica,cirurgica,enfermaria',
    is_featured: 1
  },
  {
    id: 'evolucao-adulto-uti',
    type: 'evolucao',
    category_id: 'evolucoes',
    patient_profile: 'adulto',
    title: 'Evolução de Paciente Crítico (UTI)',
    subtitle: 'Modelo estruturado focado em parâmetros intensivos.',
    content: `
Quando usar:
Evolução de pacientes graves internados em Unidades de Terapia Intensiva (UTI).

O que observar:
- Nível de sedação (Escala de RASS) ou Escala de Coma de Glasgow.
- Parâmetros e modo da ventilação mecânica.
- Estabilidade hemodinâmica e uso de Drogas Vasoativas (DVA).
- Invasões: CVC, PAM, Cateter de Diálise, PIC.
- Terapias substitutivas e controle de balanço hídrico rigoroso.
- Risco ou presença de lesão por pressão.

Modelo base:
Data e Hora. Paciente grave, mantido em leito de UTI. Nível de consciência: [sob sedação RASS X / comatoso Glasgow X]. Padrão respiratório: [em VMI acoplado ao respirador, FiO2 X% / VNI]. Hemodinâmica: [instável/estável], em uso de DVA ([Noradrenalina X ml/h]). Acessos: CVC em [local] pérvio, PAM em [local]. Pele: [íntegra / apresenta LPP estágio X em região Y]. Nutrição: dieta enteral via SNE em [X ml/h], boa aceitação. Eliminações: diurese via SVD [débito X ml], evacuação [ausente/presente]. Realizada mudança de decúbito, higiene no leito e curativos diários. Sinais vitais aferidos em monitor multiparamétrico. Segue sob monitorização contínua e cuidados intensivos. Assinatura e Coren.

Exemplo preenchido:
12/05/2026 14:00 - Paciente grave em leito de UTI. Sob sedação contínua (RASS -4). Em VMI via TOT, acoplado ao respirador sem esforço próprio. Hemodinamicamente instável, taquicárdico, mantendo PAM limítrofe às custas de Noradrenalina 10 ml/h. Mantém CVC em VJDE infundindo sedação e DVA. PAM em radial D. Apresenta LPP estágio 2 em região sacra, realizado curativo com hidrocoloide. Dieta enteral via SNE 50ml/h. Diurese via SVD com débito de 500ml no período. Realizada higiene no leito e hidratação da pele. Segue sob monitorização rigorosa. Enf. Maria Silva COREN-XX 12345.

Erros comuns:
- Não relatar as doses ou ml/h das Drogas Vasoativas.
- Não documentar alterações na integridade da pele (fundamental em UTI).
    `,
    tags: 'evolucao,uti,critico,intensiva,adulto',
    is_featured: 1
  },
  {
    id: 'evolucao-crianca',
    type: 'evolucao',
    category_id: 'evolucoes',
    patient_profile: 'crianca',
    title: 'Evolução Pediátrica',
    subtitle: 'Observação do comportamento, choro e interação.',
    content: `
Quando usar:
Evolução diária de lactentes, crianças e adolescentes em pediatria.

O que observar:
- Estado de alerta, irritabilidade, choro constante ou consolável.
- Interação com o ambiente e com a família (brinca, apatia).
- Aceitação da dieta oferecida.
- Padrão respiratório (tiragens, batimento de asa de nariz, gemência).
- Sinais vitais adequados para a idade.
- Fixação de acessos (importante devido à agitação).

Modelo base:
Data e Hora. Criança [brincando/ativa/apática], [calma/irritada/chorosa], interagindo [bem/mal] com o meio e familiares. Acompanhada pela [mãe/pai]. Eupneica em ar ambiente, afebril no momento. Corada, hidratada. Aceitação alimentar [boa/recusa]. Mantém acesso venoso periférico em [local], com fixação limpa, seca e intacta. Diurese [presente em fralda/espontânea no vaso]. Evacuação [presente/ausente]. Mãe orientada quanto à prevenção de quedas (grades do leito elevadas) e importância da hidratação oral. Segue sob cuidados de enfermagem. Assinatura e Coren.

Exemplo preenchido:
12/05/2026 09:00 - Criança ativa, brincando no leito, acompanhada pela mãe. Eupneica, afebril. Pele corada e hidratada. Mãe relata boa aceitação do café da manhã. Mantém AVP em dorso de MSE com fixação limpa e sem sinais de infiltração. Eliminações presentes e sem alterações. Grades do berço elevadas. Mãe ciente das rotinas do setor. Segue sob cuidados. Enf. Maria Silva COREN-XX 12345.

Erros comuns:
- Esquecer de citar a presença do acompanhante e as orientações dadas a ele.
- Não relatar a segurança do leito (grades).
    `,
    tags: 'evolucao,crianca,pediatria',
    is_featured: 0
  },
  {
    id: 'admissao-rn',
    category_id: 'admissoes',
    title: 'Admissão do RN',
    subtitle: 'Roteiro para primeira avaliação do recém-nascido no setor.',
    content: `Quando usar:
- Admissão do RN em alojamento conjunto, observação ou unidade neonatal.
- Recebimento do RN transferido de outro setor.

O que observar:
- Identificação do RN e da mãe/responsável, tipo de parto, IG, peso e Apgar quando disponível.
- Respiração, coloração, tônus, atividade, sucção, temperatura, perfusão e sinais de desconforto.
- Pele, coto umbilical, eliminações, risco de hipoglicemia, vínculo e aleitamento.

Estrutura do registro:
- Origem, dados de nascimento e motivo da admissão.
- Avaliação geral: atividade, respiração, pele, temperatura, sucção, coto e eliminações.
- Cuidados realizados, orientações e pendências para reavaliação.

Modelo base:
RN admitido em [setor], acompanhado por [mãe/responsável], procedente de [origem]. Nascido de [tipo de parto], IG [idade gestacional], peso [peso], Apgar [quando disponível]. Encontra-se [ativo/hipoativo], [eupneico/taquipneico], pele [corada/icterícia/cianose], perfusão [adequada/alterada], temperatura [valor]. Sucção [presente/fraca/ausente]. Coto umbilical [limpo/seco/alterado]. Eliminações [presentes/ausentes/não observadas].

Exemplo preenchido:
RN admitido em alojamento conjunto, acompanhado pela mãe, procedente do centro obstétrico. Nascido de parto vaginal, IG 39 semanas, peso 3.180 g, Apgar 8/9. Ativo e reativo ao manuseio, eupneico em ar ambiente, pele corada, boa perfusão periférica, temperatura 36,7 C. Sucção presente em seio materno. Coto limpo e seco. Diurese ainda não observada, evacuação presente.

Erros comuns:
- Registrar apenas "RN estável" sem dados objetivos.
- Omitir respiração, temperatura, sucção, pele, coto e eliminações.
- Não registrar orientações à mãe/responsável e sinais de alerta.`,
    type: 'admissao',
    patient_profile: 'RN',
    tags: 'rn,recém-nascido,admissão,alojamento conjunto,apgar,coto umbilical,sucção',
    is_featured: 1
  },
  {
    id: 'evolucao-diaria-rn',
    category_id: 'evolucoes',
    title: 'Evolução diária do RN',
    subtitle: 'Roteiro de evolução para recém-nascido em acompanhamento.',
    content: `Quando usar:
- Avaliação diária do RN em alojamento conjunto, observação ou unidade neonatal.
- Registro de estabilidade, intercorrências e orientações à família.

O que observar:
- Atividade, reatividade, choro, sono, respiração, coloração, temperatura e perfusão.
- Sucção, pega, aceitação, vômitos, distensão, diurese e evacuação.
- Pele, icterícia, coto umbilical, higiene, vínculo e sinais de alerta.

Estrutura do registro:
- Estado geral e sinais observados.
- Alimentação, eliminações, pele e coto umbilical.
- Cuidados realizados, orientações e plano de reavaliação.

Modelo base:
RN em acompanhamento, [ativo/reativo/sonolento], [eupneico/taquipneico] em [ar ambiente/suporte], pele [corada/icterícia/cianose], perfusão [adequada/alterada], temperatura [valor]. Sucção [efetiva/fraca/ausente], aceitando [seio materno/fórmula/dieta prescrita]. Diurese [presente/ausente], evacuação [presente/ausente]. Coto umbilical [limpo/seco/alterado].

Exemplo preenchido:
RN em alojamento conjunto, ativo e reativo ao manuseio, eupneico em ar ambiente, pele corada, boa perfusão periférica, temperatura 36,6 C. Sucção efetiva em seio materno, sem vômitos no período. Diurese e evacuação presentes conforme relato materno. Coto limpo, seco e sem odor. Mãe orientada quanto à amamentação em livre demanda, higiene do coto e sinais de alerta.

Erros comuns:
- Não diferenciar dado observado de relato do responsável.
- Omitir eliminações, alimentação, pele e coto.
- Registrar orientação sem dizer qual orientação foi feita.`,
    type: 'evolucao',
    patient_profile: 'RN',
    tags: 'rn,recém-nascido,evolução,amamentação,coto umbilical,icterícia,eliminações',
    is_featured: 1
  },
  {
    id: 'admissao-gestante',
    category_id: 'admissoes',
    title: 'Admissão da gestante',
    subtitle: 'Roteiro inicial para coleta de dados e avaliação obstétrica.',
    content: `Quando usar:
- Entrada da gestante em triagem obstétrica, pronto atendimento, centro obstétrico ou internação.
- Registro da queixa inicial e dos dados importantes para continuidade do cuidado.

O que observar:
- DUM, IG estimada, DPP, G/P/A, pré-natal, comorbidades, alergias e medicações.
- Queixa principal, dor, contrações, perda de líquido, sangramento e movimentação fetal.
- Sinais vitais, estado emocional, acompanhante, exames disponíveis e orientações.

Estrutura do registro:
- Identificação, idade gestacional e antecedentes obstétricos.
- Queixa principal, sintomas associados e avaliação materna.
- Avaliação fetal conforme rotina, condutas, orientações e comunicação à equipe.

Modelo base:
Gestante admitida em [setor], IG [semanas+dias] pela [DUM/USG], G/P/A [dados], acompanhada por [acompanhante]. Refere [queixa principal] com início em [tempo]. [Nega/refere] perda de líquido, sangramento, contrações e redução de movimentação fetal. Sinais vitais [valores]. Dor [escala/local]. Alergias [sim/não]. Orientada quanto ao fluxo do atendimento e sinais de alerta.

Exemplo preenchido:
Gestante admitida em triagem obstétrica, IG 38 semanas e 2 dias pela DUM, G2P1A0, acompanhada pelo companheiro. Refere contrações irregulares há 4 horas. Nega perda de líquido e sangramento vaginal, refere movimentação fetal presente. PA 118x76 mmHg, FC 86 bpm, T 36,5 C. Dor tipo cólica 4/10. Nega alergias medicamentosas. Orientada a comunicar perda de líquido, sangramento, dor intensa ou redução de movimentos fetais.

Erros comuns:
- Não registrar IG e fonte do cálculo.
- Omitir perdas vaginais, sangramento, contrações e movimentação fetal.
- Não anotar sinais vitais, dor e comunicação à equipe.`,
    type: 'admissao',
    patient_profile: 'Gestante',
    tags: 'gestante,admissão,obstetrícia,dum,dpp,contrações,movimentação fetal,perda de líquido',
    is_featured: 1
  },
  {
    id: 'evolucao-diaria-gestante',
    category_id: 'evolucoes',
    title: 'Evolução diária da gestante',
    subtitle: 'Roteiro para acompanhamento diário da gestante internada.',
    content: `Quando usar:
- Gestante em observação, internação clínica, pré-parto ou acompanhamento seriado.
- Comparação de evolução entre turnos e resposta às condutas.

O que observar:
- Estado geral, dor, sono, aceitação alimentar, hidratação e eliminações.
- PA, FC, temperatura, edema, cefaleia, epigastralgia e alterações visuais.
- Contrações, perda de líquido, sangramento, movimentação fetal e BCF quando rotina.

Estrutura do registro:
- Condição geral, sinais vitais e queixas atuais.
- Sintomas obstétricos e avaliação fetal conforme disponibilidade.
- Cuidados realizados, exames, orientações e plano de reavaliação.

Modelo base:
Gestante em acompanhamento, IG [semanas+dias], [consciente/orientada], estado geral [bom/regular], sinais vitais [valores]. Refere [queixas] ou nega dor, sangramento, perda de líquido e contrações. Movimentação fetal [presente/reduzida/não avaliada]. BCF [valor/não realizado conforme rotina]. Mantidos cuidados prescritos e vigilância de sinais de alerta.

Exemplo preenchido:
Gestante em observação, IG 35 semanas, consciente e orientada, bom estado geral. PA 112x70 mmHg, FC 82 bpm, T 36,4 C. Nega cefaleia, alterações visuais, epigastralgia, sangramento e perda de líquido. Refere movimentação fetal presente e contrações esporádicas sem padrão regular. Aceitou dieta, diurese presente. Mantidas orientações de repouso relativo, hidratação e comunicação de sinais de alerta.

Erros comuns:
- Evoluir apenas sinais vitais sem dados obstétricos.
- Não registrar movimentação fetal quando aplicável.
- Omitir sintomas de alerta e resposta às condutas.`,
    type: 'evolucao',
    patient_profile: 'Gestante',
    tags: 'gestante,evolução,pré-parto,internação,movimentação fetal,contrações,pressão arterial',
    is_featured: 1
  },
  {
    id: 'admissao-puerpera',
    category_id: 'admissoes',
    title: 'Admissão da puérpera',
    subtitle: 'Roteiro de admissão após parto vaginal ou cesárea.',
    content: `Quando usar:
- Chegada da puérpera ao alojamento conjunto, enfermaria ou recuperação.
- Transferência após parto vaginal, cesárea ou outro setor.

O que observar:
- Tipo de parto, horário, anestesia, intercorrências e prescrição vigente.
- Sinais vitais, dor, nível de consciência, sangramento, lóquios e involução uterina.
- Ferida operatória, episiotomia/laceração, mamas, pega, vínculo com RN e eliminações.

Estrutura do registro:
- Origem, tipo de parto e tempo de pós-parto.
- Avaliação clínica: sinais vitais, dor, útero, lóquios, feridas e eliminações.
- Aleitamento, vínculo, cuidados realizados e orientações.

Modelo base:
Puérpera admitida em [setor], pós-parto [vaginal/cesárea] há [tempo], acompanhada por [acompanhante/RN]. Encontra-se [consciente/orientada], sinais vitais [valores], dor [escala/local]. Útero [contraído/alterado], lóquios [quantidade/cor/odor]. Ferida operatória/episiotomia [aspecto]. Mamas [aspecto], aleitamento [em livre demanda/com dificuldade]. Orientada sobre higiene, deambulação, amamentação e sinais de alerta.

Exemplo preenchido:
Puérpera admitida em alojamento conjunto, pós-parto cesárea há 6 horas, acompanhada do RN. Consciente e orientada, PA 116x74 mmHg, FC 88 bpm, T 36,6 C, dor incisional 5/10. Útero contraído, lóquios rubros em pequena quantidade, sem odor fétido. Curativo abdominal limpo e seco. Mamas sem sinais flogísticos, iniciando aleitamento com auxílio. Orientada sobre higiene, mobilização segura, amamentação e sinais de alerta.

Erros comuns:
- Não registrar tipo de parto e tempo de pós-parto.
- Omitir lóquios, útero, dor e ferida quando aplicável.
- Não avaliar amamentação, vínculo e orientações.`,
    type: 'admissao',
    patient_profile: 'Puérpera',
    tags: 'puérpera,admissão,puerpério,pós-parto,lóquios,amamentação,cesárea',
    is_featured: 1
  },
  {
    id: 'evolucao-diaria-puerpera',
    category_id: 'evolucoes',
    title: 'Evolução diária da puérpera',
    subtitle: 'Roteiro para avaliação diária no puerpério.',
    content: `Quando usar:
- Evolução de puérpera em alojamento conjunto, enfermaria ou observação.
- Acompanhamento de recuperação, aleitamento, dor e sinais de alerta.

O que observar:
- Sinais vitais, dor, sono, aceitação alimentar, eliminações e deambulação.
- Lóquios: cor, quantidade, odor e coágulos.
- Útero, ferida operatória, episiotomia/laceração, mamas, pega e vínculo com RN.

Estrutura do registro:
- Estado geral e sinais vitais.
- Avaliação puerperal: útero, lóquios, feridas, dor e eliminações.
- Aleitamento, cuidados realizados, resposta e orientações.

Modelo base:
Puérpera em acompanhamento, [consciente/orientada], sinais vitais [valores], dor [escala/local]. Lóquios [rubros/serosos/albos] em [pequena/moderada/grande] quantidade, [com/sem] odor fétido. Útero [contraído/alterado]. Ferida operatória/episiotomia [aspecto]. Mamas [aspecto], aleitamento [efetivo/com dificuldade]. Deambula [com/sem auxílio].

Exemplo preenchido:
Puérpera consciente e orientada, hemodinamicamente estável, PA 110x70 mmHg, FC 80 bpm, T 36,5 C. Refere dor incisional 3/10 com melhora após analgesia prescrita. Lóquios rubros em pequena quantidade, sem odor fétido. Útero contraído. Curativo limpo e seco. Mamas sem sinais flogísticos, aleitamento em livre demanda com pega assistida. Deambula com auxílio e diurese espontânea presente.

Erros comuns:
- Não caracterizar lóquios.
- Omitir dor, ferida operatória ou episiotomia.
- Não registrar avaliação das mamas, aleitamento e resposta à analgesia.`,
    type: 'evolucao',
    patient_profile: 'Puérpera',
    tags: 'puérpera,evolução,puerpério,lóquios,amamentação,mamas,cesárea',
    is_featured: 1
  },
  {
    id: 'admissao-idoso',
    category_id: 'admissoes',
    title: 'Admissão do idoso',
    subtitle: 'Roteiro de admissão com foco em segurança, pele e funcionalidade.',
    content: `Quando usar:
- Admissão do idoso em enfermaria, observação, clínica médica ou instituição de cuidado.
- Recebimento de paciente idoso transferido de outro setor.

O que observar:
- Motivo da admissão, acompanhante, comorbidades, alergias e medicamentos de uso contínuo.
- Consciência, orientação, comunicação, dor, sinais vitais e queixa principal.
- Mobilidade, marcha, dispositivos, risco de queda, pele, nutrição, hidratação e eliminações.

Estrutura do registro:
- Origem, motivo da admissão e fonte das informações.
- Condição clínica inicial, sinais vitais, cognição e comunicação.
- Funcionalidade, risco de queda, pele, risco de lesão por pressão e medidas de segurança.

Modelo base:
Idoso admitido em [setor], procedente de [origem], acompanhado por [acompanhante]. Encontra-se [consciente/orientado/confuso], comunicativo [sim/não], sinais vitais [valores], dor [escala/local]. Mobilidade [independente/com auxílio/acamada], risco de queda [presente/ausente]. Pele [íntegra/lesões], hidratação [adequada/alterada], eliminações [relato]. Alergias [sim/não], medicações de uso contínuo [informadas/não informadas].

Exemplo preenchido:
Idoso admitido em clínica médica, procedente do pronto atendimento, acompanhado pela filha. Consciente, comunicativo, orientado em pessoa e local, PA 132x78 mmHg, FC 84 bpm, T 36,4 C, refere dor lombar 4/10. Deambula com auxílio e bengala, risco de queda presente. Pele íntegra, com ressecamento em MMII. Aceitação alimentar reduzida segundo acompanhante, diurese presente. Mantidas grades elevadas conforme rotina e campainha ao alcance.

Erros comuns:
- Não registrar funcionalidade e risco de queda.
- Omitir avaliação de pele e risco de lesão por pressão.
- Não diferenciar orientação basal de confusão aguda.`,
    type: 'admissao',
    patient_profile: 'Idoso',
    tags: 'idoso,admissão,risco de queda,pele,funcionalidade,segurança,lesão por pressão',
    is_featured: 1
  },
  {
    id: 'evolucao-diaria-idoso',
    category_id: 'evolucoes',
    title: 'Evolução diária do idoso',
    subtitle: 'Roteiro de evolução diária com foco em segurança e funcionalidade.',
    content: `Quando usar:
- Evolução diária do idoso internado ou em observação.
- Acompanhamento de consciência, mobilidade, pele, dor e riscos.

O que observar:
- Consciência, orientação, comunicação, humor, sono, dor e sinais vitais.
- Aceitação alimentar, hidratação, náuseas, diurese, evacuação e continência.
- Mobilidade, transferências, risco de queda, pele, áreas de pressão e mudança de decúbito.

Estrutura do registro:
- Estado geral, cognição, sinais vitais e dor.
- Alimentação, hidratação, eliminações e mobilidade.
- Pele, risco de queda, prevenção de lesão por pressão e orientações ao acompanhante.

Modelo base:
Idoso em acompanhamento, [consciente/orientado/confuso], sinais vitais [valores], dor [escala/local]. Alimentação [aceita/recusa/parcial], hidratação [adequada/alterada], eliminações [presentes/alteradas]. Mobilidade [independente/com auxílio/acamada], risco de queda [presente/ausente]. Pele [íntegra/alterada], medidas de prevenção [descrição].

Exemplo preenchido:
Idoso consciente, comunicativo, orientado conforme basal, PA 128x76 mmHg, FC 78 bpm, T 36,6 C. Refere dor leve em joelho direito 3/10. Aceitou parcialmente a dieta, diurese presente, evacuação ausente no período. Deambula com auxílio e andador, risco de queda mantido. Pele íntegra, sem hiperemia em proeminências ósseas. Realizada mudança de decúbito e mantidas medidas de segurança.

Erros comuns:
- Repetir evolução sem reavaliar pele, dor e mobilidade.
- Não registrar risco de queda e medidas tomadas.
- Omitir aceitação alimentar, hidratação e eliminações.`,
    type: 'evolucao',
    patient_profile: 'Idoso',
    tags: 'idoso,evolução,risco de queda,pele,mobilidade,funcionalidade,segurança',
    is_featured: 1
  },
  {
    id: 'escala-glasgow',
    category_id: 'escalas',
    title: 'Escala de Coma de Glasgow (ECG)',
    subtitle: 'Avaliação do nível de consciência por abertura ocular, resposta verbal e motora.',
    content: `Quando usar:
- Traumatismo cranioencefálico, AVC, intoxicações, pós-operatório neurológico e qualquer rebaixamento de consciência.
- Reavaliação seriada de pacientes críticos ou com risco de deterioração neurológica.
- Triagem em emergência e monitorização em UTI.

Como aplicar:
A pontuação total varia de 3 a 15, somando os três componentes. Avaliar a melhor resposta obtida.

[TABELA: Abertura Ocular (O)]
Pontos|Resposta|Descrição
4|Espontânea|Olhos abertos sem estímulo
3|Ao chamado|Abre os olhos com estímulo verbal
2|À dor|Abre os olhos com estímulo doloroso
1|Ausente|Não abre os olhos com nenhum estímulo
NT|Não testável|Edema palpebral, trauma orbital, sedação
[/TABELA]

[TABELA: Resposta Verbal (V)]
Pontos|Resposta|Descrição
5|Orientada|Sabe nome, local, tempo
4|Confusa|Conversa mas desorientada
3|Palavras inapropriadas|Palavras isoladas sem contexto
2|Sons incompreensíveis|Gemidos, grunhidos
1|Ausente|Sem resposta verbal
NT|Não testável|Intubação, afasia, traqueostomia
[/TABELA]

[TABELA: Resposta Motora (M)]
Pontos|Resposta|Descrição
6|Obedece comandos|Executa ordem simples
5|Localiza dor|Movimento direcionado ao estímulo doloroso
4|Retira à dor|Flexão de retirada normal
3|Flexão anormal|Decorticação (flexão dos braços ao peito)
2|Extensão anormal|Descerebração (extensão e pronação)
1|Ausente|Sem resposta motora
[/TABELA]

Registrar SEMPRE no formato O_ V_ M_ = Total. Exemplo: O3 V4 M5 = 12.

Interpretação:
A pontuação total estratifica a gravidade do TCE e orienta condutas. Quanto menor o valor, maior o comprometimento neurológico.

[TABELA: Gravidade do TCE (ATLS)]
Pontuação|Classificação|Conduta esperada
13-15|Leve|Observação clínica, TC conforme critérios
9-12|Moderada|Internação, TC obrigatória, monitorização
3-8|Grave|Via aérea definitiva (IOT), UTI, neurocirurgia
[/TABELA]

Componentes individuais têm valor prognóstico próprio. A resposta motora é o componente com maior poder preditivo de mortalidade em TCE. Queda de 2 ou mais pontos exige reavaliação imediata e comunicação à equipe médica.

Em pacientes intubados, sedados ou com edema palpebral, registrar o componente como NT (não testável) e não somar. Atualmente o GCS-Pupils (GCS + reatividade pupilar) é recomendado pelo Brain Trauma Foundation para refinar o prognóstico em TCE grave.

Observações:
- Avaliar pupilas (tamanho, simetria, reatividade) em conjunto com a ECG.
- Suspender sedação para avaliação fidedigna quando seguro.
- Em crianças <5 anos, usar a Escala de Glasgow Pediátrica (modificada para verbalização).`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'glasgow,gcs,neurológico,consciência,tce,trauma,emergência,uti',
    is_featured: 1
  },
  {
    id: 'escala-avpu',
    category_id: 'escalas',
    title: 'Escala AVPU',
    subtitle: 'Avaliação rápida do nível de consciência em quatro categorias.',
    content: `Quando usar:
- Triagem rápida em emergência, atendimento pré-hospitalar e PCR.
- Primeira avaliação do nível de consciência antes de aplicar a ECG.
- Reavaliação contínua durante o transporte de pacientes críticos.

Como aplicar:
Avaliar a melhor resposta obtida ao estímulo, do mais leve ao mais intenso.

[TABELA: Categorias AVPU]
Sigla|Significado|Descrição
A|Alerta|Olhos abertos espontaneamente, responde adequadamente
V|Verbal|Responde a estímulo verbal (chamado, ordem)
P|Pain (Dor)|Responde apenas a estímulo doloroso
U|Unresponsive|Sem resposta a nenhum estímulo
[/TABELA]

Aplicar estímulos em sequência: 1) Observar resposta espontânea; 2) Falar com o paciente; 3) Chamar pelo nome em voz mais alta; 4) Aplicar estímulo doloroso (compressão do leito ungueal ou trapézio).

Interpretação:
A escala AVPU é mais rápida que a ECG, porém menos detalhada. Útil para identificar rapidamente pacientes que necessitam avaliação aprofundada.

[TABELA: Correlação com Glasgow]
AVPU|ECG aproximada|Conduta
A|14-15|Avaliação clínica padrão
V|12-13|Avaliação mais detalhada, ECG completa
P|6-8|Risco de via aérea, considerar IOT
U|≤3|Suporte avançado de vida imediato
[/TABELA]

Pacientes em categoria P ou U têm alto risco de perda de proteção de via aérea. Em pré-hospitalar, qualquer rebaixamento (V, P, U) indica transporte rápido para avaliação especializada. A escala não substitui a ECG no ambiente hospitalar, mas é excelente para reavaliações frequentes.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'avpu,consciência,emergência,triagem,pré-hospitalar,neurológico',
    is_featured: 1
  },
  {
    id: 'escala-rass',
    category_id: 'escalas',
    title: 'Escala RASS (Richmond Agitation-Sedation)',
    subtitle: 'Avaliação do nível de sedação e agitação em UTI.',
    content: `Quando usar:
- Pacientes em ventilação mecânica ou sob sedação contínua em UTI.
- Ajuste do alvo de sedação conforme prescrição médica (geralmente 0 a -2).
- Detecção de agitação, dor não controlada ou despertar inadequado.

Como aplicar:
Observar o paciente por 10 segundos. Se não responder, falar nome e pedir para abrir os olhos. Se não responder, aplicar estímulo físico (sacudir ombro).

[TABELA: Escala RASS]
Pontos|Termo|Descrição
+4|Combativo|Violento, perigo imediato à equipe
+3|Muito agitado|Puxa tubos/cateteres, agressivo
+2|Agitado|Movimentos não propositais frequentes
+1|Inquieto|Ansioso, sem movimentos agressivos
0|Alerta e calmo|Estado ideal
-1|Sonolento|Não totalmente alerta, mantém olhos abertos >10s ao chamado
-2|Sedação leve|Despertar breve (<10s) ao chamado
-3|Sedação moderada|Movimento ao chamado, sem contato visual
-4|Sedação profunda|Sem resposta à voz, movimento ao estímulo físico
-5|Não desperta|Sem resposta a qualquer estímulo
[/TABELA]

Procedimento de avaliação em 3 passos:
1. Observar: se ativo (alerta, inquieto, agitado, combativo) → pontuar +1 a +4.
2. Chamar pelo nome: se abrir olhos e manter contato visual >10s → -1; <10s → -2; movimento sem olhar → -3.
3. Estímulo físico: se movimento → -4; sem resposta → -5.

Interpretação:
A meta usual de sedação em pacientes ventilados é RASS 0 a -2 (sedação leve, despertável). Sedação profunda (-4 ou -5) aumenta tempo de ventilação, delirium e mortalidade.

[TABELA: Alvos terapêuticos]
RASS|Significado clínico|Ação
+1 a +4|Agitação|Avaliar dor, delirium, hipóxia, retirada
0 a -2|Sedação leve (alvo ideal)|Manter
-3|Sedação moderada|Reavaliar necessidade
-4 a -5|Sedação profunda|Reduzir sedativos se não houver indicação
[/TABELA]

RASS deve ser realizado a cada turno (mínimo a cada 4 horas) e antes/após ajustes de sedação. Sempre associar à avaliação de dor (ex.: BPS) e delirium (CAM-ICU). Despertar diário (interrupção da sedação) é recomendado para reduzir tempo de VM.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'rass,sedação,uti,ventilação mecânica,agitação,delirium',
    is_featured: 1
  },
  {
    id: 'escala-pupilar',
    category_id: 'escalas',
    title: 'Avaliação Pupilar',
    subtitle: 'Exame de tamanho, simetria e reatividade das pupilas.',
    content: `Quando usar:
- Avaliação neurológica de rotina em UTI, neurologia, neurocirurgia e emergência.
- Suspeita de hipertensão intracraniana, AVC, herniação, intoxicação.
- Pós-operatório de neurocirurgia e em pacientes com TCE.

Como aplicar:
Em ambiente com pouca luz, observar tamanho basal e simetria. Aplicar luz de uma lanterna no olho de cada lado e observar a resposta direta (contração da pupila iluminada) e consensual (contração da pupila contralateral).

[TABELA: Tamanho Pupilar (mm)]
Diâmetro|Classificação|Significado
1-2 mm|Miose|Opióides, lesão pontina, colírio mio
3-5 mm|Normal|Tamanho fisiológico em luz ambiente
6-8 mm|Midríase|Anticolinérgicos, lesão mesencefálica, morte encefálica
>8 mm|Midríase paralítica|Lesão grave, parada cardíaca
[/TABELA]

[TABELA: Reatividade à luz]
Resposta|Sigla|Significado
Reativa|R / +|Contração rápida e completa
Lenta|L|Contração lenta ou parcial
Não reativa|NR / -|Sem contração à luz
[/TABELA]

[TABELA: Achados clínicos importantes]
Achado|Possível causa
Anisocoria (assimetria)|Herniação uncal, lesão do III par
Midríase fixa bilateral|Anóxia grave, morte encefálica, atropina
Miose puntiforme|Intoxicação por opióides, lesão pontina
Pupila de Marcus-Gunn|Lesão do nervo óptico
[/TABELA]

Interpretação:
A reatividade pupilar é controlada pelo nervo óculo-motor (III par craniano) e seu trajeto pelo mesencéfalo. Alterações refletem lesão neurológica grave e exigem comunicação imediata.

Anisocoria nova com pupila dilatada unilateral é sinal clássico de herniação uncal (urgência neurocirúrgica). Em vítimas de TCE, a tríade de Cushing (hipertensão, bradicardia, respiração irregular) associada a midríase indica hipertensão intracraniana grave.

Registrar sempre: tamanho em mm, simetria (isocóricas ou anisocóricas), reatividade direta e consensual de cada olho. Exemplo: PD 3 mm R / PE 3 mm R - isocóricas e fotorreagentes.

Observações:
- Medicamentos podem confundir a avaliação: opióides (miose), atropina e adrenérgicos (midríase).
- Em pacientes com prótese ocular ou cirurgia oftalmológica prévia, registrar como não avaliável.
- A pupilometria automatizada (NPi) é cada vez mais usada em centros especializados.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'pupila,neurológico,reatividade,anisocoria,midríase,miose,hic',
    is_featured: 0
  },
  {
    id: 'escala-news2',
    category_id: 'escalas',
    title: 'NEWS2 (National Early Warning Score)',
    subtitle: 'Detecção precoce de deterioração clínica em adultos.',
    content: `Quando usar:
- Triagem e monitorização contínua de adultos em enfermarias e emergência.
- Reavaliação após procedimentos, mudanças clínicas ou intervenções.
- Padrão recomendado pelo NHS (Reino Unido) e em diversas instituições brasileiras.

Como aplicar:
Pontuar cada parâmetro fisiológico e somar. Acrescentar 2 pontos se SatO2 <92% em paciente com hipercapnia conhecida (DPOC tipo 2).

[TABELA: Frequência Respiratória (rpm)]
≤8|9-11|12-20|21-24|≥25
3|1|0|2|3
[/TABELA]

[TABELA: SatO2 Escala 1 - Padrão (%)]
≤91|92-93|94-95|≥96
3|2|1|0
[/TABELA]

[TABELA: SatO2 Escala 2 - DPOC tipo 2 (%)]
≤83|84-85|86-87|88-92 (ar)|93-94 (O2)|95-96 (O2)|≥97 (O2)
3|2|1|0|1|2|3
[/TABELA]

[TABELA: Outros parâmetros]
Parâmetro|3|2|1|0|1|2|3
Ar/O2 suplementar|—|—|O2|Ar ambiente|—|—|—
PA Sistólica (mmHg)|≤90|91-100|101-110|111-219|—|—|≥220
Frequência Cardíaca (bpm)|≤40|—|41-50|51-90|91-110|111-130|≥131
Nível de consciência|—|—|—|Alerta|—|—|Confuso/V/P/U
Temperatura (°C)|≤35.0|—|35.1-36.0|36.1-38.0|38.1-39.0|≥39.1|—
[/TABELA]

Interpretação:
A pontuação total orienta a frequência de reavaliação e o nível de resposta clínica necessária.

[TABELA: Conduta por pontuação total]
NEWS2|Risco|Frequência mínima|Resposta
0|Baixo|12/12h|Enfermagem padrão
1-4|Baixo|4/6h|Enfermagem decide se aumenta vigilância
3 em 1 parâmetro|Baixo-médio|1/1h|Avaliação por enfermeiro
5-6|Médio|1/1h|Equipe de resposta rápida (ERR)
≥7|Alto|Contínua|ERR e UTI imediata
[/TABELA]

Pontuação ≥7 está associada a alta mortalidade em 24h e indica necessidade de monitorização em ambiente com maior densidade de cuidados (semi-intensiva ou UTI). Pacientes com 3 pontos em um único parâmetro também exigem atenção, mesmo com NEWS2 baixo.

A escala foi validada para sepse, IAM, AVC e deterioração clínica em geral. Não é recomendada para gestantes (>20 semanas), pacientes pediátricos ou em final de vida com prognóstico definido.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'news2,deterioração,early warning,sepse,resposta rápida,sinais vitais',
    is_featured: 1
  },
  {
    id: 'escala-mews',
    category_id: 'escalas',
    title: 'MEWS (Modified Early Warning Score)',
    subtitle: 'Identificação precoce de pacientes em risco de deterioração.',
    content: `Quando usar:
- Versão simplificada para uso em enfermarias e emergência.
- Quando o NEWS2 não está implementado institucionalmente.
- Avaliação por equipe de enfermagem em rotinas de sinais vitais.

Como aplicar:
Pontuar cada parâmetro e somar. Avaliar a cada turno ou conforme protocolo.

[TABELA: Parâmetros MEWS]
Parâmetro|3|2|1|0|1|2|3
PA Sistólica (mmHg)|≤70|71-80|81-100|101-199|—|≥200|—
Frequência Cardíaca (bpm)|—|<40|41-50|51-100|101-110|111-129|≥130
Frequência Respiratória (rpm)|—|<9|—|9-14|15-20|21-29|≥30
Temperatura (°C)|—|<35|—|35-38.4|—|≥38.5|—
Nível de Consciência|—|—|—|Alerta|Voz|Dor|Sem resposta
[/TABELA]

Interpretação:
A soma orienta a necessidade de reavaliação e escalonamento de cuidados.

[TABELA: Conduta por pontuação]
MEWS|Risco|Conduta
0-2|Baixo|Reavaliação a cada turno
3-4|Moderado|Reavaliação 4/4h, comunicar enfermeiro
≥5|Alto|Comunicar médico, equipe de resposta rápida
[/TABELA]

Pontuação ≥5 ou aumento súbito de ≥3 pontos entre avaliações está associado a maior risco de PCR, internação em UTI e mortalidade em 60 dias. Estudos brasileiros validaram a escala em hospitais gerais e oncológicos.

A escala não considera saturação de oxigênio, sendo essa uma limitação importante. Em pacientes respiratórios, complementar com SatO2 e necessidade de suplementação. O NEWS2 é considerado superior em populações mistas, porém o MEWS é mais simples de aplicar.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'mews,deterioração,early warning,sinais vitais,enfermaria',
    is_featured: 0
  },
  {
    id: 'escala-qsofa',
    category_id: 'escalas',
    title: 'qSOFA (Quick SOFA)',
    subtitle: 'Triagem rápida de risco para sepse fora da UTI.',
    content: `Quando usar:
- Triagem de pacientes com suspeita de infecção fora da UTI.
- Recomendado pelo Surviving Sepsis Campaign para identificação precoce.
- Aplicação à beira-leito em segundos.

Como aplicar:
Cada critério vale 1 ponto. Total varia de 0 a 3.

[TABELA: Critérios qSOFA]
Critério|Valor de corte|Pontos
Frequência Respiratória|≥22 rpm|1
Alteração do nível de consciência|Glasgow <15|1
Pressão Arterial Sistólica|≤100 mmHg|1
[/TABELA]

Interpretação:
qSOFA ≥2 em paciente com infecção suspeita ou confirmada indica alta probabilidade de desfecho desfavorável (mortalidade hospitalar ou permanência prolongada em UTI ≥3 dias).

[TABELA: Conduta por pontuação]
qSOFA|Significado|Conduta
0-1|Baixo risco|Manter avaliação clínica e laboratorial
≥2|Alto risco para sepse|Investigar foco, lactato, hemocultura, antibiótico em até 1h
[/TABELA]

O qSOFA NÃO é diagnóstico de sepse — é uma ferramenta de triagem. O diagnóstico de sepse atualmente (Sepsis-3) requer infecção suspeita/confirmada + aumento agudo do SOFA ≥2 pontos. Em pacientes com qSOFA ≥2, avaliar:

- Lactato sérico (>2 mmol/L indica hipoperfusão)
- Hemoculturas antes do antibiótico
- Antibiótico de amplo espectro em até 1 hora
- Cristaloide 30 mL/kg se hipotensão ou lactato >4 mmol/L
- Vasopressor se PAM <65 mmHg após volume

A sensibilidade do qSOFA isolado é limitada (~60%). Recomenda-se associar à pesquisa de SIRS, sinais de hipoperfusão (mottling, oligúria, alteração mental) e exames laboratoriais.

Observações:
- A campanha "Sepsis Hour-1" preconiza intervenções na primeira hora.
- Em UTI, usar SOFA completo (avaliação multi-orgânica).
- Pacientes imunossuprimidos podem apresentar sinais atípicos.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'qsofa,sepse,deterioração,infecção,sepsis 3,surviving sepsis',
    is_featured: 1
  },
  {
    id: 'escala-eva',
    category_id: 'escalas',
    title: 'EVA (Escala Visual Analógica)',
    subtitle: 'Quantificação subjetiva da intensidade da dor.',
    content: `Quando usar:
- Avaliação da dor em adultos e adolescentes com capacidade cognitiva preservada.
- Reavaliação após analgésicos, procedimentos ou mudanças clínicas.
- Recomendada pela OMS como "5º sinal vital".

Como aplicar:
Apresentar uma linha horizontal de 10 cm sem subdivisões numeradas (apenas as âncoras nas extremidades). O paciente marca o ponto que representa sua dor.

[TABELA: Âncoras da EVA]
Extremidade|Significado
0 cm (esquerda)|"Ausência de dor"
10 cm (direita)|"Pior dor imaginável"
[/TABELA]

Medir com régua a distância em mm/cm da extremidade esquerda até a marca do paciente.

[TABELA: Classificação da intensidade]
Pontuação|Intensidade|Conduta de enfermagem
0|Sem dor|Manter conforto
1-3|Leve|Medidas não farmacológicas, analgésico simples
4-6|Moderada|Analgésico opióide fraco ou AINE
7-9|Intensa|Opióide forte, reavaliar em 30 min
10|Insuportável|Avaliação médica imediata
[/TABELA]

Interpretação:
A EVA tem boa sensibilidade para detectar mudanças clinicamente importantes (redução de 30% é significativa). É amplamente validada e considerada padrão-ouro em pesquisa de dor.

Limitações importantes: requer compreensão abstrata, capacidade motora para marcar e contexto cultural adequado. Não é apropriada para idosos com déficit cognitivo, crianças <8 anos ou pacientes em UTI sem comunicação.

A escala numérica verbal (ENV/EVN) — pedir nota de 0 a 10 — tem correlação muito boa com a EVA e é mais prática à beira-leito.

Documentar SEMPRE: intensidade, localização, característica (queimação, pontada, cólica, latejante), fatores de melhora/piora, irradiação, sinais associados e resposta ao analgésico em 30-60 min.

Observações:
- A escala não mede sofrimento, apenas intensidade.
- Dor crônica exige avaliação multidimensional (Brief Pain Inventory, McGill).
- Em UTI sem comunicação, usar BPS ou CPOT.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'eva,dor,analgesia,sinal vital,oms,visual analógica',
    is_featured: 1
  },
  {
    id: 'escala-evn',
    category_id: 'escalas',
    title: 'EVN (Escala Verbal Numérica)',
    subtitle: 'Avaliação rápida da dor por nota verbal de 0 a 10.',
    content: `Quando usar:
- Avaliação rotineira da dor em adultos comunicativos.
- À beira-leito quando não há régua para EVA disponível.
- Triagem inicial e reavaliação após analgesia.

Como aplicar:
Perguntar ao paciente: "Em uma escala de 0 a 10, sendo 0 nenhuma dor e 10 a pior dor possível, qual nota você daria para sua dor agora?"

[TABELA: Classificação da EVN]
Pontuação|Intensidade|Significado clínico
0|Sem dor|Estado de conforto
1-3|Leve|Pouco interfere nas atividades
4-6|Moderada|Interfere em algumas atividades
7-10|Intensa|Limita a maioria das atividades
[/TABELA]

[TABELA: Reavaliação após analgesia]
Via do medicamento|Tempo para reavaliar
Endovenosa|15-30 minutos
Oral|45-60 minutos
Intramuscular|30-45 minutos
[/TABELA]

Interpretação:
A meta após analgesia é EVN ≤3 ou redução de pelo menos 30% da pontuação inicial. Falha em atingir essa meta indica necessidade de reavaliar dose, intervalo, via, classe medicamentosa ou foco da dor.

A escala correlaciona-se fortemente com a EVA (r > 0,90) e tem a vantagem de não exigir material. Pode ser aplicada por telefone e em ambientes pré-hospitalares.

Limitações: paciente precisa entender o conceito numérico, estar comunicativo e ter capacidade cognitiva preservada. Em idosos com demência leve, ainda pode ser viável; em demência moderada/grave, usar escalas observacionais (ex.: PAINAD).

Registrar características da dor: localização, irradiação, qualidade (queimação, cólica, pontada), duração, fatores que pioram/melhoram e sintomas associados (náusea, sudorese, dispneia).`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'evn,enn,dor,numérica,analgesia,sinal vital',
    is_featured: 1
  },
  {
    id: 'escala-flacc',
    category_id: 'escalas',
    title: 'Escala FLACC (Dor Pediátrica)',
    subtitle: 'Avaliação comportamental da dor em crianças não-verbais.',
    content: `Quando usar:
- Crianças de 2 meses a 7 anos.
- Pacientes pediátricos sedados ou com déficit cognitivo.
- Quando a criança não consegue se autorrelatar (pré-verbal, pós-operatório imediato).

Como aplicar:
Observar a criança por 1-5 minutos em repouso ou durante manipulação. Pontuar 5 categorias de 0 a 2 cada (total 0-10).

[TABELA: Critérios FLACC]
Categoria|0|1|2
Face (Face)|Sem expressão particular|Caretas ocasionais, retraído|Tremor frequente do queixo, mandíbula cerrada
Legs (Pernas)|Posição normal, relaxadas|Inquietas, tensas|Chutando ou pernas esticadas
Activity (Atividade)|Quieta, posição normal|Contorcendo-se, balançando|Curvada, rígida ou com movimentos bruscos
Cry (Choro)|Sem choro (acordado ou dormindo)|Gemidos, lamentos ocasionais|Choro constante, gritos, soluços frequentes
Consolability (Consolabilidade)|Calma, relaxada|Tranquiliza-se com toque ou conversa|Difícil de consolar ou confortar
[/TABELA]

Interpretação:

[TABELA: Pontuação FLACC]
Pontuação|Intensidade|Conduta
0|Relaxada e confortável|Manter cuidados
1-3|Desconforto leve|Medidas não farmacológicas
4-6|Dor moderada|Analgésico + reavaliar
7-10|Dor intensa ou desconforto grave|Analgésico forte, avaliação médica
[/TABELA]

A FLACC é uma escala observacional validada para múltiplos contextos pediátricos: pós-operatório, procedimentos, doença aguda e crônica. Tem alta concordância interavaliador (kappa >0,8) quando usada por profissionais treinados.

Em crianças com paralisia cerebral ou alterações neurológicas, considerar a FLACC modificada (r-FLACC), que inclui descritores específicos para esse perfil. Em RN, usar NIPS (Neonatal Infant Pain Scale).

Importante: observar a criança no contexto familiar. Choro pode indicar medo, fome, sono ou desconforto, não necessariamente dor. Reavaliar após medidas de conforto (colo materno, sucção não nutritiva, contato pele a pele) antes de assumir dor.

Observações:
- Em crianças maiores de 4-5 anos que entendem expressões, pode-se usar a Escala de Faces de Wong-Baker.
- Documentar o contexto da avaliação (repouso, procedimento, após analgésico).
- A meta pós-analgesia é FLACC ≤3.`,
    type: 'escala',
    patient_profile: 'Criança',
    tags: 'flacc,dor,pediátrica,criança,observacional,pós-operatório',
    is_featured: 1
  },
  {
    id: 'escala-braden',
    category_id: 'escalas',
    title: 'Escala de Braden',
    subtitle: 'Estratificação de risco para Lesão por Pressão (LPP).',
    content: `Quando usar:
- Admissão hospitalar e reavaliação periódica (24/24h ou conforme protocolo).
- Pacientes acamados, idosos, com mobilidade reduzida, críticos, pós-operatórios.
- Recomendação da Anvisa e do Ministério da Saúde para segurança do paciente.

Como aplicar:
Avaliar 6 subescalas com pontuações de 1 a 4 (exceto fricção, que vai de 1 a 3). Total varia de 6 a 23.

[TABELA: Percepção sensorial]
Pontos|Descrição
1|Totalmente limitada (não responde a estímulos dolorosos)
2|Muito limitada (responde apenas a estímulos dolorosos)
3|Levemente limitada (responde a ordens verbais)
4|Nenhuma limitação (responde adequadamente)
[/TABELA]

[TABELA: Umidade]
Pontos|Descrição
1|Constantemente úmida (sudorese, urina, fezes)
2|Muito úmida (troca de roupa de cama no mínimo 1 vez/turno)
3|Ocasionalmente úmida (troca extra 1x/dia)
4|Raramente úmida (pele geralmente seca)
[/TABELA]

[TABELA: Atividade]
Pontos|Descrição
1|Acamado
2|Confinado à cadeira (locomoção severamente limitada)
3|Anda ocasionalmente (curtas distâncias com ou sem ajuda)
4|Anda frequentemente (fora do quarto a cada 2h)
[/TABELA]

[TABELA: Mobilidade]
Pontos|Descrição
1|Totalmente imóvel
2|Muito limitada (mudanças pequenas e infrequentes)
3|Levemente limitada (mudanças frequentes mas pequenas)
4|Sem limitações
[/TABELA]

[TABELA: Nutrição]
Pontos|Descrição
1|Muito pobre (jejum, NPO, dieta líquida prolongada)
2|Provavelmente inadequada (raramente come uma refeição completa)
3|Adequada (come a maior parte de cada refeição)
4|Excelente (come integralmente todas as refeições)
[/TABELA]

[TABELA: Fricção e Cisalhamento]
Pontos|Descrição
1|Problema (escorrega no leito, requer reposicionamento frequente com fricção)
2|Problema em potencial (move-se com alguma assistência, escorrega ocasionalmente)
3|Sem problema aparente (move-se independente com força adequada)
[/TABELA]

Interpretação:

[TABELA: Classificação do risco]
Pontuação|Classificação|Conduta
≥19|Sem risco|Avaliação diária
15-18|Risco leve|Mudança de decúbito 2/2h, hidratação da pele
13-14|Risco moderado|Decúbito 2/2h, colchão piramidal, calcanheiras
10-12|Risco alto|Colchão pneumático, decúbito 1/1h, dieta nutricional
≤9|Risco muito alto|Colchão pneumático, mobilização frequente, equipe multi
[/TABELA]

A escala é validada para adultos em diferentes contextos (hospitalar, domiciliar, cuidados paliativos). Para crianças, usar a Escala de Braden Q. Para neonatos, usar a Escala de Neonatal Skin Risk Assessment (NSRAS).

Pacientes com pontuação ≤14 já apresentam risco significativo e devem receber intervenções preventivas imediatas. A inspeção da pele deve ser feita a cada turno, prestando atenção especial a proeminências ósseas (sacro, calcâneo, trocânter, occipital em crianças).

Observações:
- Nutrição inadequada e umidade constante são os fatores que mais aumentam o risco.
- A escala não substitui o exame físico — sempre inspecionar a pele.
- Documentar todas as medidas preventivas, não apenas a pontuação.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'braden,lesão por pressão,lpp,pele,prevenção,segurança,anvisa',
    is_featured: 1
  },
  {
    id: 'escala-norton',
    category_id: 'escalas',
    title: 'Escala de Norton',
    subtitle: 'Avaliação simplificada de risco para Lesão por Pressão.',
    content: `Quando usar:
- Alternativa à Braden quando se busca avaliação mais simples e rápida.
- Pacientes geriátricos institucionalizados.
- Triagem inicial em unidades de longa permanência.

Como aplicar:
Pontuar 5 categorias de 1 a 4 cada. Total varia de 5 a 20.

[TABELA: Categorias da Escala de Norton]
Categoria|4|3|2|1
Estado físico geral|Bom|Razoável|Pobre|Muito ruim
Estado mental|Alerta|Apático|Confuso|Estuporoso
Atividade|Deambula|Caminha com ajuda|Restrito a cadeira|Acamado
Mobilidade|Total|Levemente limitada|Muito limitada|Imóvel
Incontinência|Ausente|Ocasional|Habitualmente urinária|Urinária e fecal
[/TABELA]

Interpretação:

[TABELA: Classificação de risco]
Pontuação|Classificação|Conduta
≥18|Baixo risco|Avaliação a cada 48-72h
14-17|Risco moderado|Mudança de decúbito 2/2h, hidratação
≤13|Alto risco|Colchão especial, decúbito 1/1h, equipe especializada
[/TABELA]

A escala foi desenvolvida em 1962 e é uma das mais antigas para LPP. Tem a vantagem de ser rápida e fácil, porém é menos sensível que a Braden em populações jovens ou em UTI.

Pontuação ≤14 está associada a risco aumentado em até 6 vezes para desenvolvimento de LPP em 14 dias. Em idosos institucionalizados, a Norton mantém boa correlação com a Braden e é amplamente usada na Europa.

Observações:
- Considerar Braden em pacientes complexos ou em UTI.
- A incontinência fecal está associada à pior pontuação devido ao impacto da umidade ácida na pele.
- Reavaliar pelo menos semanalmente em longa permanência, diariamente em hospital.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'norton,lpp,lesão por pressão,risco,idoso,geriatria',
    is_featured: 0
  },
  {
    id: 'escala-morse',
    category_id: 'escalas',
    title: 'Escala de Quedas de Morse',
    subtitle: 'Estratificação de risco para quedas em adultos hospitalizados.',
    content: `Quando usar:
- Admissão hospitalar e reavaliação a cada turno ou após mudanças clínicas.
- Após queda, alta de UTI ou início de medicamento de risco.
- Programa de segurança do paciente (Meta Internacional 6 da OMS).

Como aplicar:
Pontuar 6 itens conforme tabela. Somar para obter o total.

[TABELA: Histórico de quedas]
Critério|Pontos
Sem queda nos últimos 3 meses|0
Queda nos últimos 3 meses|25
[/TABELA]

[TABELA: Diagnóstico secundário]
Critério|Pontos
Não|0
Sim (mais de uma doença ativa)|15
[/TABELA]

[TABELA: Auxílio na deambulação]
Critério|Pontos
Nenhum/cadeira de rodas/acamado/enfermagem auxilia|0
Muletas, bengala, andador|15
Apoia-se em móveis/parede|30
[/TABELA]

[TABELA: Terapia EV/heparina/hep. baixo peso]
Critério|Pontos
Não|0
Sim|20
[/TABELA]

[TABELA: Modo de andar]
Critério|Pontos
Normal/acamado/em cadeira de rodas|0
Fraco (passos curtos, postura apoiada)|10
Comprometido (cambaleante, precisa ajuda)|20
[/TABELA]

[TABELA: Estado mental]
Critério|Pontos
Orientado quanto à própria capacidade|0
Superestima sua capacidade ou esquece suas limitações|15
[/TABELA]

Interpretação:

[TABELA: Classificação de risco]
Pontuação|Risco|Conduta
0-24|Baixo|Cuidados padrão de segurança
25-44|Moderado|Prevenção padronizada (sinalização, grades, calçado antiderrapante)
≥45|Alto|Prevenção intensiva (acompanhante, supervisão, contenção se indicada)
[/TABELA]

A escala foi validada em 1989 e tem boa sensibilidade (78%) e especificidade (83%) para predizer quedas em 7 dias. A Anvisa preconiza seu uso (ou alternativa similar) como parte do Protocolo de Prevenção de Quedas.

Pacientes em alto risco devem receber:
- Identificação visual (pulseira amarela ou similar)
- Sinalização sobre o leito
- Grades elevadas com travas
- Cama em posição baixa
- Calçado antiderrapante
- Acompanhamento próximo durante deambulação
- Suporte para ida ao banheiro

Documentar SEMPRE: pontuação total, categoria de risco, intervenções implementadas e orientação ao paciente/família.

Observações:
- A escala não é validada para pediatria — usar Humpty Dumpty (pediátrica).
- Em saúde mental, considerar Edmonson (mais específica).
- Quedas são evento adverso evitável — todas devem ser comunicadas e investigadas.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'morse,quedas,segurança,prevenção,meta internacional,anvisa',
    is_featured: 1
  },
  {
    id: 'escala-apgar',
    category_id: 'escalas',
    title: 'Escala de Apgar',
    subtitle: 'Avaliação da vitalidade do recém-nascido ao nascer.',
    content: `Quando usar:
- 1º e 5º minutos de vida de todo RN.
- Manter avaliação a cada 5 minutos até estabilização se Apgar 5º <7.
- Não é critério para iniciar reanimação (esta inicia conforme algoritmo no primeiro minuto).

Como aplicar:
Avaliar 5 parâmetros, pontuando cada um de 0 a 2. Total varia de 0 a 10.

[TABELA: Parâmetros do Apgar]
Sinal|0|1|2
Aparência (cor)|Cianose/palidez generalizada|Acrocianose (extremidades cianóticas)|Totalmente rosada
Pulso (FC)|Ausente|<100 bpm|≥100 bpm
Gesticulação (irritabilidade reflexa)|Sem resposta|Caretas|Tosse, espirro, choro vigoroso
Atividade (tônus)|Flácido|Alguma flexão|Movimentos ativos, boa flexão
Respiração|Ausente|Lenta, irregular, choro fraco|Boa, choro vigoroso
[/TABELA]

Mnemônico: APGAR (Aparência, Pulso, Gesticulação, Atividade, Respiração).

Interpretação:

[TABELA: Pontuação no 1º minuto - vitalidade ao nascer]
Pontuação|Significado
8-10|Boa vitalidade
4-7|Vitalidade moderada (necessita atenção)
0-3|Vitalidade grave (asfixia)
[/TABELA]

[TABELA: Pontuação no 5º minuto - prognóstico neurológico]
Pontuação|Significado
≥7|Bom prognóstico
4-6|Necessita observação prolongada
≤3|Risco aumentado de sequelas neurológicas
[/TABELA]

O Apgar NÃO é critério para iniciar manobras de reanimação. A decisão de reanimar baseia-se em: gestação a termo, choro/respiração presente e tônus muscular bom. Se qualquer resposta for "não", levar à mesa de reanimação para avaliar FC, respiração e tônus, conforme algoritmo da Sociedade Brasileira de Pediatria (SBP).

Apgar de 5º minuto <7 está associado a maior risco de encefalopatia hipóxico-isquêmica, sequelas neurológicas e necessidade de UTI neonatal. Avaliar pH de cordão umbilical e considerar hipotermia terapêutica em casos selecionados.

Sempre registrar os 5 componentes e a soma. Em RN com manobras de reanimação, registrar o Apgar com a observação "sob reanimação" para contextualizar.

Observações:
- O Apgar reflete o esforço da reanimação, não apenas o estado do RN.
- Em RN pré-termo, o tônus e a respiração podem estar fisiologicamente reduzidos.
- Não é preditor isolado de outcome — usar em conjunto com outros parâmetros.`,
    type: 'escala',
    patient_profile: 'RN',
    tags: 'apgar,rn,recém-nascido,vitalidade,neonatal,parto,sala de parto',
    is_featured: 1
  },
  {
    id: 'escala-silverman-andersen',
    category_id: 'escalas',
    title: 'Boletim de Silverman-Andersen',
    subtitle: 'Avaliação do desconforto respiratório no recém-nascido.',
    content: `Quando usar:
- RN com sinais de desconforto respiratório (taquipneia, gemido, retração).
- Acompanhamento de RN pré-termo nas primeiras horas de vida.
- Decisão sobre necessidade de oxigênio ou suporte ventilatório.

Como aplicar:
Avaliar 5 parâmetros, pontuando de 0 a 2 cada. Total 0 a 10. Quanto MAIOR a pontuação, MAIOR o desconforto (inverso ao Apgar).

[TABELA: Parâmetros do Silverman-Andersen]
Sinal|0|1|2
Movimento tóraco-abdominal|Sincrônico|Tórax imóvel, abdome em movimento|Tórax e abdome dissociados (balancim)
Retração intercostal|Ausente|Discreta|Acentuada
Retração xifoidea|Ausente|Discreta|Acentuada
Batimento de asa nasal|Ausente|Discreto|Acentuado
Gemido expiratório|Ausente|Audível com estetoscópio|Audível sem estetoscópio
[/TABELA]

Interpretação:

[TABELA: Pontuação e conduta]
Pontuação|Desconforto|Conduta
0|Ausente|Observação normal
1-3|Leve|Monitorização, oxigenoterapia se SatO2 <90%
4-6|Moderado|CPAP, avaliação neonatologista, gasometria
7-10|Grave|Ventilação mecânica, UTIN
[/TABELA]

O boletim deve ser aplicado a cada 30 minutos a 1 hora em RN sintomáticos. A piora progressiva ou pontuação ≥4 sustentada indica necessidade de suporte ventilatório (CPAP nasal ou intubação).

Sinais sugestivos de gravidade independente da pontuação:
- Cianose central refratária a O2
- SatO2 <85% mesmo com FiO2 alta
- Apneia recorrente
- Bradicardia (FC <100 bpm)
- Acidose respiratória progressiva

Causas comuns de desconforto respiratório em RN:
- Taquipneia transitória do RN (TTRN)
- Síndrome do desconforto respiratório (SDR/doença das membranas hialinas)
- Síndrome de aspiração meconial (SAM)
- Pneumonia/sepse neonatal
- Hipertensão pulmonar persistente
- Cardiopatia congênita

Observações:
- O gemido expiratório é sinal de alerta — indica esforço para manter capacidade residual funcional.
- O movimento em "balancim" indica fadiga diafragmática iminente.
- Em RN <28 semanas, considerar surfactante exógeno precoce.`,
    type: 'escala',
    patient_profile: 'RN',
    tags: 'silverman,andersen,rn,desconforto respiratório,neonatal,boletim',
    is_featured: 1
  },
  {
    id: 'escala-katz',
    category_id: 'escalas',
    title: 'Índice de Katz (AVD)',
    subtitle: 'Avaliação da independência nas Atividades de Vida Diária.',
    content: `Quando usar:
- Avaliação funcional do idoso na admissão hospitalar e na alta.
- Acompanhamento em geriatria, cuidados paliativos e reabilitação.
- Planejamento de alta hospitalar e necessidade de cuidador.

Como aplicar:
Avaliar 6 atividades básicas de vida diária. Para cada uma, classificar:
- Independente: realiza sem ajuda
- Dependente: precisa de auxílio, supervisão ou não realiza

[TABELA: Atividades Básicas de Vida Diária (ABVD)]
Atividade|Independente (I)|Dependente (D)
Banho|Banha-se sem ajuda ou recebe ajuda em uma única parte|Recebe ajuda para mais de uma parte do corpo
Vestir|Pega roupas e se veste completamente sem ajuda|Não consegue se vestir ou veste-se parcialmente
Higiene pessoal|Vai ao banheiro, usa o vaso e se higieniza|Necessita ajuda no caminho ou no banheiro
Transferência|Move-se da cama para cadeira sem ajuda|Precisa de ajuda para se mover ou está acamado
Continência|Controle completo de eliminações|Incontinência total ou parcial
Alimentação|Alimenta-se sem ajuda|Precisa de ajuda para comer ou usar sonda
[/TABELA]

Interpretação:

[TABELA: Classificação funcional]
Atividades independentes|Classificação
6 atividades|Independente
4-5 atividades|Dependência parcial
≤3 atividades|Dependência importante
0 atividades|Dependente total
[/TABELA]

A ordem de perda das funções segue um padrão hierárquico: primeiro banho, depois vestir-se, ir ao banheiro, transferir-se, continência e por último alimentação. Esse padrão tem valor prognóstico para evolução funcional.

A escala foi desenvolvida em 1963 por Sidney Katz e é uma das mais utilizadas em geriatria mundialmente. Tem boa confiabilidade interavaliador (kappa >0,9) e correlação com mortalidade, institucionalização e necessidade de cuidador.

Idosos com dependência em ≥3 atividades têm risco aumentado de institucionalização em 1 ano e maior mortalidade hospitalar. A reabilitação focada nas atividades preservadas é mais efetiva que tentar recuperar as perdidas.

A escala avalia ABVD (autocuidado básico). Para avaliação mais ampla, complementar com:
- Lawton-Brody (AIVD): preparar refeições, telefone, finanças, etc.
- Escala de Tinetti: equilíbrio e marcha
- Mini Mental: cognição

Observações:
- Registrar a causa da dependência (cognitiva, motora, dor, motivacional).
- Reavaliar após reabilitação ou mudança clínica.
- A escala não capta nuances — usar como triagem inicial.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'katz,avd,funcionalidade,idoso,geriatria,independência',
    is_featured: 1
  },
  {
    id: 'escala-lawton',
    category_id: 'escalas',
    title: 'Escala de Lawton-Brody (AIVD)',
    subtitle: 'Avaliação das Atividades Instrumentais de Vida Diária.',
    content: `Quando usar:
- Complemento ao Katz para avaliação funcional ampliada.
- Idosos em ambulatório, com queixa cognitiva ou social.
- Planejamento de cuidados domiciliares e suporte familiar.

Como aplicar:
Avaliar 7 atividades instrumentais (versão simplificada — original tem 8 para mulheres e 5 para homens, mas a versão usada no Brasil é unissex).

[TABELA: Atividades Instrumentais]
Atividade|3 (sem ajuda)|2 (com pouca ajuda)|1 (não consegue)
Usar telefone|Procura, disca, atende e fala|Atende e disca números conhecidos|Não usa
Fazer compras|Realiza todas as compras|Pequenas compras|Não consegue
Preparar refeições|Planeja e prepara|Prepara se ingredientes prontos|Não cozinha
Cuidar da casa|Mantém sozinho ou com ajuda ocasional|Tarefas leves|Não realiza
Lavar roupas|Lava completamente|Pequenas peças|Não lava
Usar transporte|Conduz ou usa transporte público|Pega táxi ou pede carona|Não sai
Tomar remédios|Toma corretamente sozinho|Necessita lembretes|Não consegue
Cuidar do dinheiro|Gerencia sozinho (banco, contas)|Pequenas compras|Não administra
[/TABELA]

Interpretação:
Soma os pontos de cada atividade. Pontuação máxima de 24 pontos (8 atividades x 3) ou 21 (versão de 7).

[TABELA: Classificação - versão 7 atividades]
Pontuação|Classificação
21|Independência total
20-15|Dependência parcial leve
14-10|Dependência moderada
≤9|Dependência grave
[/TABELA]

[TABELA: Classificação - versão 8 atividades]
Pontuação|Classificação
24|Independência total
23-16|Dependência parcial
15-9|Dependência grave
[/TABELA]

A perda de AIVD geralmente precede a perda de ABVD em até 2 anos. Comprometimento em AIVD é sinal precoce de declínio cognitivo, especialmente quando associado a queixa de memória.

Atividades mais sensíveis para detectar declínio cognitivo:
- Cuidar do dinheiro (geralmente a primeira a se perder)
- Tomar medicamentos
- Usar transporte
- Preparar refeições

Em homens, a versão original exclui preparo de refeições, lavanderia e cuidados domésticos. Porém, com a transformação social, a versão unissex tem sido preferida.

A escala é frequentemente usada em conjunto com o MMSE para diagnóstico de demência. Comprometimento de AIVD + déficit cognitivo no MMSE = critério para Comprometimento Cognitivo Leve ou demência (DSM-5).

Observações:
- Considerar o nível educacional, ocupação prévia e contexto cultural.
- Idosos rurais podem ter diferentes parâmetros (ex.: não usar transporte público).
- Reavaliar a cada 6-12 meses ou após eventos clínicos.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'lawton,aivd,brody,funcionalidade,idoso,geriatria,demência',
    is_featured: 0
  },
  {
    id: 'escala-mmse',
    category_id: 'escalas',
    title: 'Mini Exame do Estado Mental (MEEM)',
    subtitle: 'Rastreio de comprometimento cognitivo em adultos e idosos.',
    content: `Quando usar:
- Triagem cognitiva em ambulatório de geriatria e clínica geral.
- Avaliação pré-operatória em idosos.
- Suspeita de demência, delirium ou comprometimento cognitivo leve.
- Acompanhamento longitudinal de declínio cognitivo.

Como aplicar:
Aplicar em ambiente tranquilo, sem distrações. Tempo aproximado de aplicação: 5-10 minutos. Pontuação máxima 30.

[TABELA: Domínios do MEEM]
Domínio|Pontos|O que avalia
Orientação temporal|5|Ano, estação, mês, dia da semana, dia do mês
Orientação espacial|5|País, estado, cidade, local, andar
Memória imediata|3|Repetir 3 palavras (ex.: vaso, carro, tijolo)
Atenção e cálculo|5|Subtrair 7 de 100 sucessivamente OU soletrar "MUNDO" ao contrário
Memória de evocação|3|Lembrar das 3 palavras anteriores
Linguagem|2|Nomear 2 objetos (relógio, caneta)
Repetição|1|Repetir "Nem aqui, nem ali, nem lá"
Comando triplo|3|Pegar papel, dobrar ao meio, colocar no chão
Leitura|1|Ler e obedecer "Feche os olhos"
Escrita|1|Escrever frase com sujeito e verbo
Cópia|1|Copiar dois pentágonos sobrepostos
[/TABELA]

Interpretação:
Os pontos de corte variam conforme escolaridade — fundamental para interpretação correta no Brasil:

[TABELA: Pontos de corte por escolaridade (Brucki et al.)]
Escolaridade|Ponto de corte (suspeita de déficit)
Analfabetos|≤19
1-4 anos|≤23
5-8 anos|≤24
9-11 anos|≤26
≥12 anos|≤28
[/TABELA]

Pontuações abaixo do corte sugerem comprometimento cognitivo e exigem investigação aprofundada (avaliação neuropsicológica, exames laboratoriais, imagem cerebral).

Padrões sugestivos por domínio:
- Comprometimento de orientação temporal precoce → demência tipo Alzheimer
- Comprometimento atencional flutuante → delirium
- Comprometimento visuoconstrutivo (pentágonos) → comprometimento subcortical
- Linguagem preservada com memória ruim → Alzheimer típico
- Linguagem com erros parafásicos → AVC, demência semântica

Limitações importantes:
- Influência forte da escolaridade
- Baixa sensibilidade para comprometimento cognitivo leve (CCL)
- Não avalia bem funções executivas
- Pode ser normal em demência frontotemporal precoce

Para suspeita de CCL ou queixa cognitiva com MEEM normal, considerar:
- MoCA (Montreal Cognitive Assessment): mais sensível
- Teste do Relógio: avalia executivas
- Fluência verbal (animais em 1 min): avalia linguagem e executivas

Observações:
- Aplicar SEMPRE com paciente sentado, óculos e aparelho auditivo se usar.
- Não dar dicas durante a aplicação.
- Documentar nível educacional para interpretação correta.`,
    type: 'escala',
    patient_profile: 'Idoso',
    tags: 'mmse,meem,mini mental,cognição,demência,alzheimer,geriatria,rastreio',
    is_featured: 1
  },
  {
    id: 'escala-bristol',
    category_id: 'escalas',
    title: 'Escala de Bristol (Fezes)',
    subtitle: 'Classificação visual da consistência das fezes.',
    content: `Quando usar:
- Avaliação de eliminações intestinais em internação.
- Investigação de constipação, diarreia e síndrome do intestino irritável.
- Monitoramento de pacientes em uso de laxantes, opióides, enteral.

Como aplicar:
Classificar a aparência das fezes em uma das 7 categorias.

[TABELA: Classificação de Bristol]
Tipo|Aparência|Significado
1|Bolinhas duras separadas, como nozes|Constipação grave
2|Forma de salsicha, mas com grumos|Constipação moderada
3|Salsicha com rachaduras na superfície|Normal (firme)
4|Salsicha lisa e macia, como uma cobra|Ideal (normal)
5|Pedaços moles com bordas bem definidas|Fibra insuficiente
6|Pedaços fofos com bordas irregulares, pastosas|Diarreia leve
7|Aquosa, sem pedaços sólidos, líquida|Diarreia grave
[/TABELA]

Interpretação:

[TABELA: Conduta por tipo]
Tipo|Avaliação|Conduta
1-2|Constipação|Hidratação, fibra, laxante se necessário
3-4|Normal|Manter rotina
5-7|Tendência à diarreia|Avaliar causa (infecciosa, medicamentosa, dieta)
[/TABELA]

A escala foi desenvolvida na Universidade de Bristol em 1997 (Heaton & Lewis) e é validada mundialmente. É considerada padrão para avaliação intestinal em pesquisa e prática clínica.

Aspectos a documentar além do tipo Bristol:
- Frequência das eliminações (vezes/dia ou dias entre evacuações)
- Esforço para evacuar
- Sensação de evacuação incompleta
- Presença de sangue, muco, restos alimentares
- Cor (acolia, melena, hematoquezia)
- Odor (fétido pode indicar má absorção)

Em pacientes hospitalizados em uso de opióides, é comum constipação iatrogênica (tipo 1-2). Considerar laxante profilático precoce (lactulose, polietilenoglicol).

Em diarreia hospitalar persistente (tipo 6-7), avaliar:
- Diarreia por Clostridium difficile (especialmente após antibióticos)
- Diarreia por dieta enteral (osmótica, infusão rápida)
- Diarreia por hipoalbuminemia
- Pseudodiarreia (impactação fecal com escape)

Observações:
- Em pediatria, usar versão modificada (Bristol Stool Form Scale for Children).
- A escala não substitui exame físico abdominal.
- Documentar com foto se possível em casos de dúvida diagnóstica.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'bristol,fezes,constipação,diarreia,eliminação,intestinal',
    is_featured: 0
  },
  {
    id: 'escala-mallampati',
    category_id: 'escalas',
    title: 'Classificação de Mallampati',
    subtitle: 'Predição de dificuldade de intubação orotraqueal.',
    content: `Quando usar:
- Avaliação pré-anestésica em cirurgias eletivas.
- Avaliação de via aérea em UTI antes de IOT planejada.
- Triagem de pacientes com risco de via aérea difícil.

Como aplicar:
Solicitar ao paciente sentado, com cabeça em posição neutra, abrir a boca ao máximo e protruir a língua ao máximo sem fonar. Avaliar estruturas visíveis na orofaringe.

[TABELA: Classes de Mallampati]
Classe|Estruturas visíveis|Significado
I|Palato mole, úvula, pilares amigdalianos, amígdalas|Via aérea provavelmente fácil
II|Palato mole, úvula, base dos pilares|Via aérea fácil
III|Palato mole e base da úvula apenas|Via aérea potencialmente difícil
IV|Apenas palato duro visível|Alta probabilidade de via aérea difícil
[/TABELA]

Interpretação:
Classes III e IV têm sensibilidade variável (40-60%) e especificidade alta (80%) para predizer intubação difícil. A escala não deve ser usada isoladamente — deve compor uma avaliação multifatorial de via aérea.

[TABELA: Conduta conforme classe]
Classe|Conduta
I-II|Anestesia/IOT padrão
III|Preparar adjuntos (videolaringoscópio, bougie)
IV|Considerar IOT acordado, fibroscopia, via aérea difícil
[/TABELA]

Outros preditores de via aérea difícil (avaliar em conjunto):
- Abertura bucal <3 cm (entre incisivos)
- Distância tireomentoniana <6 cm
- Mobilidade cervical reduzida
- Pescoço curto e grosso (circunferência >43 cm)
- Obesidade (IMC >35)
- Macroglossia, micrognatia, prognatismo
- Trauma facial, queimadura, radioterapia cervical
- Síndromes congênitas (Down, Pierre Robin)
- Patologias laríngeas

Mnemônico LEMON para via aérea difícil:
- L (Look): inspeção externa
- E (Evaluate 3-3-2): abertura bucal, distância mento-hióideo, hióide-tireoide
- M (Mallampati): classes III-IV
- O (Obstruction): tumor, hematoma, corpo estranho
- N (Neck mobility): mobilidade reduzida

Em pacientes Mallampati III-IV ou com múltiplos preditores, preparar:
- Videolaringoscópio (Glidescope, McGrath)
- Máscara laríngea de resgate
- Bougie de Eschmann
- Kit de cricotireoidostomia
- Plano alternativo de via aérea documentado

Observações:
- A escala foi modificada por Samsoon e Young para incluir classe IV.
- Pode ser falseada por respiração, fonação ou cabeça inclinada.
- Repetir em duas posições (sentado e supino) aumenta a acurácia.`,
    type: 'escala',
    patient_profile: 'Adulto',
    tags: 'mallampati,via aérea,intubação,iot,pré-anestésico,uti',
    is_featured: 0
  },
  {
    id: 'administracao-intramuscular',
    category_id: 'procedimentos',
    title: 'Administração intramuscular',
    subtitle: 'Passos essenciais para preparo, escolha do local e segurança.',
    content: `Indicação:
- Administração de medicamento prescrito por via intramuscular.
- Uso quando via, volume, local e técnica estiverem de acordo com prescrição e protocolo.

Materiais:
- Prescrição, identificação do paciente, medicamento, seringa e agulha adequada.
- Algodão ou gaze, antisséptico, luvas conforme rotina, bandeja limpa e coletor de perfurocortante.

Passo a passo:
- Conferir paciente, medicamento, dose, via, horário, validade, aspecto e alergias.
- Higienizar mãos, preparar material e explicar o procedimento.
- Escolher local conforme idade, volume, massa muscular, medicamento e protocolo: deltoide, ventroglúteo, vasto lateral ou outro local permitido.
- Posicionar paciente, realizar antissepsia, introduzir agulha em ângulo de 90 graus e administrar lentamente.
- Descartar perfurocortante imediatamente e registrar administração e intercorrências.

Cuidados:
- Avaliar inflamação, edema, hematoma, lesão, dor intensa ou alteração no local.
- Respeitar volume máximo por local conforme idade, medicamento e protocolo.
- Observar dor, sangramento, tontura, alergia e resposta do paciente.

Complicações:
- Dor intensa, hematoma, sangramento, lesão nervosa, abscesso ou reação alérgica.
- Erro de paciente, dose, via, medicamento ou horário.
- Acidente com perfurocortante.

Observações:
- Não administrar se houver dúvida sobre prescrição, medicamento, dose, via ou diluição.
- Alguns medicamentos exigem técnica específica, diluente próprio ou observação após aplicação.
- Seguir protocolo institucional e orientação do enfermeiro responsável.`,
    type: 'procedimento',
    patient_profile: 'Adulto',
    tags: 'intramuscular,im,medicação,procedimento,agulha,administração,deltoide,ventroglúteo',
    is_featured: 0
  },
  {
    id: 'diluicao-medicamentos',
    category_id: 'medicamentos',
    title: 'Diluição de medicamentos',
    subtitle: 'Checklist seguro antes de preparar e administrar medicamentos.',
    content: `Nome:
Diluição de medicamentos

Classe:
Consulta transversal de segurança medicamentosa para preparo, reconstituição, diluição e administração. Não se refere a um único fármaco.

Apresentação:
- Conferir nome do medicamento, concentração, forma farmacêutica, lote, validade e integridade.
- Verificar se exige reconstituição antes da diluição.
- Observar partículas, alteração de cor, precipitação ou aspecto incomum.

Vias:
- Confirmar via prescrita: EV, IM, SC, VO, enteral ou outra.
- Conferir se a apresentação é compatível com a via prescrita.
- Para via EV, avaliar acesso, permeabilidade, compatibilidade, tempo de infusão e necessidade de bomba.

Diluição:
- Conferir diluente indicado, volume final, concentração final, estabilidade e tempo de infusão.
- Verificar compatibilidade com outras soluções e medicamentos em uso.
- Identificar seringa, equipo ou frasco com medicamento, dose, diluente, horário e profissional conforme rotina.
- Em medicamentos de maior risco, realizar dupla checagem.

Cuidados de enfermagem:
- Confirmar paciente, medicamento, dose, via, horário, registro, orientação, forma e resposta conforme rotina local.
- Verificar alergias, sinais vitais quando necessário e parâmetros exigidos antes da administração.
- Monitorar reação adversa, extravasamento, flebite, dor, alteração clínica e resposta terapêutica.
- Registrar preparo, administração, intercorrências e comunicação à equipe.

Observações:
- Em caso de dúvida, não preparar nem administrar até confirmar prescrição, bula, protocolo, farmácia ou enfermeiro responsável.
- Não misturar medicamentos sem confirmação de compatibilidade.
- Descartar sobras conforme protocolo e respeitar validade após preparo.`,
    type: 'medicamento',
    patient_profile: 'Adulto',
    tags: 'medicamento,diluição,preparo,segurança,administração,dupla checagem,compatibilidade',
    is_featured: 1
  },
  ...admissoesContent,
  ...anotacoesContent,
  ...altasContent,
  ...medicationClinicalItems,
  ...vaccinationClinicalItems
];

export const retiredSeedItemIds = [
  'curativo-simples',
  'hipoglicemia-conduta-inicial',
  'calculo-gotejamento',
  'ig-dum-dpp',
  ...legacyMedicationItemIds
];

export const seedCategoryMigrations = [
  { from: 'modelos', to: 'anotacoes' },
  { from: 'calculos', to: 'calculadoras' },
  { from: 'materno-infantil', to: 'anotacoes' },
  { from: 'consulta-rapida', to: 'anotacoes' }
];

export const retiredSeedCategoryIds = [
  'modelos',
  'calculos',
  'materno-infantil',
  'consulta-rapida'
];

export const bundledContentPack: ContentPack = {
  categories: seedCategories,
  categoryMigrations: seedCategoryMigrations,
  description: 'Conteúdo inicial offline instalado junto com o app.',
  id: 'clivo-core-br',
  items: seedItems,
  patientProfiles,
  retiredCategoryIds: retiredSeedCategoryIds,
  retiredItemIds: retiredSeedItemIds,
  status: 'bundled',
  title: 'Clivo Enfermagem Core',
  version: '2026.05.20-medicamentos'
};
