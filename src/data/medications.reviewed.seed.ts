import type { Medication } from '../types/medication';

export const reviewedMedications: Medication[] = [
  {
    "id": "dipirona",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Dipirona",
    "nomesComerciais": [
      "Novalgina",
      "Anador",
      "Magnopyrol",
      "Dipimed"
    ],
    "indicacaoResumo": "Analgésico e antitérmico, usado para dor e febre.",
    "efeitosAdversosPrincipais": [
      "Reações alérgicas",
      "Hipotensão, principalmente em administração EV rápida",
      "Náuseas",
      "Vômitos",
      "Raramente agranulocitose ou reações cutâneas graves"
    ],
    "doseUsualReferencia": "Adultos: 500 mg a 1 g por dose, conforme prescrição, podendo repetir em intervalos usuais de 6/6 h ou 8/8 h. Dose máxima usual: 4 g/dia. Pediatria: usar cálculo por peso conforme bula/protocolo.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: não se aplica. IM: geralmente não diluir. EV: administrar lentamente; pode ser diluída conforme apresentação e protocolo institucional.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser usada com SF 0,9% conforme protocolo institucional. Na via EV, evitar administração rápida pelo risco de hipotensão.",
    "cuidadosRapidosEnfermagem": [
      "Confirmar alergia prévia a dipirona/pirazolonas.",
      "Monitorar PA se administração EV.",
      "Administrar EV lentamente.",
      "Observar sinais de reação alérgica, rash, broncoespasmo ou hipotensão.",
      "Registrar dor/febre antes e resposta após administração."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "moderado",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "Bulário/Anvisa, bula profissional e protocolo institucional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de dipirona monoidratada",
      "dose": "Bula profissional de dipirona monoidratada",
      "vias": "Bula profissional de dipirona monoidratada",
      "diluicao": "Bula profissional e protocolo institucional",
      "compatibilidadeSF09": "Bula profissional/protocolo institucional",
      "efeitosAdversos": "Bula profissional de dipirona monoidratada",
      "altoRisco": "Não classificada como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 20,
      "maxDiariaMg": 4000,
      "observacao": "Dose máxima diária de 4g. Monitorar sinais de reações alérgicas e hipotensão."
    }
  },
  {
    "id": "paracetamol",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Paracetamol",
    "nomesComerciais": [
      "Tylenol",
      "Parador",
      "Dôrico"
    ],
    "indicacaoResumo": "Analgésico e antitérmico, usado para dor leve a moderada e febre.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Vômitos",
      "Elevação de enzimas hepáticas",
      "Risco de hepatotoxicidade em dose elevada",
      "Reações cutâneas ou hipersensibilidade"
    ],
    "doseUsualReferencia": "Adultos: 500 mg a 1 g por dose, respeitando limite diário. EV em adultos ≥50 kg: 1 g a cada 6 h ou 650 mg a cada 4 h, máximo de 4 g/dia. Pediatria: calcular por peso conforme bula.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: não se aplica. EV: apresentação injetável costuma vir pronta para infusão, geralmente 10 mg/mL; administrar conforme tempo indicado na bula.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Para apresentação EV pronta, não é necessário diluir em SF 0,9%. Não misturar na mesma linha sem confirmação de compatibilidade.",
    "cuidadosRapidosEnfermagem": [
      "Verificar outros medicamentos contendo paracetamol para evitar duplicidade.",
      "Atenção em hepatopatia, alcoolismo, desnutrição ou uso crônico.",
      "Conferir dose diária total.",
      "Monitorar náuseas, rash e sinais de reação alérgica.",
      "Registrar dor/febre antes e resposta após administração."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de acetaminophen/paracetamol",
      "dose": "DailyMed/NIH - acetaminophen injection",
      "vias": "DailyMed/NIH - acetaminophen injection",
      "diluicao": "DailyMed/NIH - acetaminophen injection",
      "compatibilidadeSF09": "Bula da apresentação injetável",
      "efeitosAdversos": "DailyMed/NIH - acetaminophen injection",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": 4000,
      "observacao": "Dose máxima diária de 4g. Em pediatria, calcular por peso conforme bula. Monitorar função hepática em uso prolongado."
    }
  },
  {
    "id": "ibuprofeno",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Ibuprofeno",
    "nomesComerciais": [
      "Advil",
      "Alivium",
      "Buscofem"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal com ação analgésica, antitérmica e anti-inflamatória.",
    "efeitosAdversosPrincipais": [
      "Dor epigástrica",
      "Náuseas",
      "Dispepsia",
      "Risco de sangramento gastrointestinal",
      "Risco de piora da função renal",
      "Retenção hídrica e elevação da pressão arterial"
    ],
    "doseUsualReferencia": "Adultos: 400 mg a cada 4 a 6 horas se necessário para dor leve a moderada, conforme prescrição. Usar a menor dose efetiva pelo menor tempo possível.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Não se aplica para apresentação oral.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica para apresentação oral.",
    "cuidadosRapidosEnfermagem": [
      "Evitar uso sem avaliação em pacientes com sangramento gastrointestinal, insuficiência renal importante ou alergia a AINEs.",
      "Administrar preferencialmente após alimentação quando indicado.",
      "Monitorar dor gástrica, sangramentos e função renal em pacientes de risco.",
      "Atenção ao uso concomitante com anticoagulantes e outros AINEs."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de ibuprofen",
      "dose": "DailyMed/NIH - ibuprofen tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - ibuprofen tablet",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 10,
      "maxDiariaMg": 2400,
      "observacao": "Dose máxima diária de 2400mg. Usar a menor dose efetiva pelo menor tempo possível."
    }
  },
  {
    "id": "tramadol",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Tramadol",
    "nomesComerciais": [
      "Tramal",
      "Tramadon",
      "Sylador"
    ],
    "indicacaoResumo": "Analgésico opioide usado para dor moderada a intensa, conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Tontura",
      "Náuseas",
      "Constipação",
      "Sonolência",
      "Vômitos",
      "Prurido",
      "Risco de depressão respiratória",
      "Risco de convulsões e síndrome serotoninérgica"
    ],
    "doseUsualReferencia": "Adultos: 50 mg a 100 mg a cada 4 a 6 horas, conforme necessidade e prescrição. Dose máxima usual: 400 mg/dia. Ajustar em idosos, insuficiência renal/hepática e conforme protocolo.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: não se aplica. Injetável: pode ser administrado EV lento ou diluído conforme apresentação e protocolo institucional.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser diluído em SF 0,9% conforme protocolo institucional. Administrar EV lentamente e monitorar sedação/respiração.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar nível de consciência, FR e sedação.",
      "Atenção ao risco de queda, náuseas e vômitos.",
      "Verificar uso de antidepressivos/serotoninérgicos.",
      "Evitar administração sem checar alergia, prescrição e intervalo.",
      "Registrar intensidade da dor antes e após administração."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, bula profissional e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula profissional de tramadol",
      "dose": "DailyMed/NIH - tramadol hydrochloride",
      "vias": "Bula profissional",
      "diluicao": "Bula profissional/protocolo institucional",
      "compatibilidadeSF09": "Bula/protocolo institucional",
      "efeitosAdversos": "DailyMed/NIH - tramadol hydrochloride",
      "altoRisco": "ISMP - opioides são medicamentos de alta vigilância"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": 400,
      "observacao": "Ajustar dose em idosos, insuficiência renal/hepática. Monitorar efeitos adversos opioides."
    }
  },
  {
    "id": "morfina",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Morfina",
    "nomesComerciais": [
      "Dimorf",
      "Morfina"
    ],
    "indicacaoResumo": "Opioide forte usado para dor intensa e situações específicas conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória",
      "Sedação",
      "Náuseas",
      "Vômitos",
      "Constipação",
      "Hipotensão",
      "Prurido",
      "Retenção urinária"
    ],
    "doseUsualReferencia": "Injetável em adultos: referência comum de 0,1 a 0,2 mg/kg EV a cada 4 h se necessário, ou 10 mg IM a cada 4 h em adulto de 70 kg, sempre conforme prescrição e titulação clínica.",
    "viasAdministracao": [
      "EV",
      "IM",
      "SC",
      "VO"
    ],
    "preparoDiluicao": "EV: administrar lentamente; para infusão ou doses fracionadas, diluir conforme protocolo institucional. VO/IM/SC: conforme apresentação.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser diluída em SF 0,9% conforme protocolo institucional. Monitorar rigorosamente sedação e respiração.",
    "cuidadosRapidosEnfermagem": [
      "Checar prescrição, dose, via, concentração e intervalo.",
      "Monitorar FR, SpO2, PA, nível de consciência e sedação.",
      "Manter atenção para sinais de depressão respiratória.",
      "Avaliar dor antes e após administração.",
      "Verificar disponibilidade de naloxona conforme rotina institucional."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula profissional de morphine sulfate injection",
      "dose": "DailyMed/NIH - morphine sulfate injection",
      "vias": "DailyMed/NIH - morphine sulfate injection",
      "diluicao": "Bula profissional/protocolo institucional",
      "compatibilidadeSF09": "Protocolo institucional",
      "efeitosAdversos": "DailyMed/NIH - morphine sulfate injection",
      "altoRisco": "ISMP - opioides são medicamentos de alta vigilância"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.2,
      "maxDiariaMg": null,
      "observacao": "Morfina é um opioide forte. A dose deve ser titulada clinicamente. Monitorar efeitos adversos e função respiratória."
    }
  },
  {
    "id": "ceftriaxona",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Ceftriaxona",
    "nomesComerciais": [
      "Rocefin",
      "Triaxin",
      "Ceftriaxona"
    ],
    "indicacaoResumo": "Cefalosporina de terceira geração usada para infecções bacterianas sensíveis.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Náuseas",
      "Rash",
      "Dor no local da aplicação",
      "Alterações hematológicas",
      "Reações de hipersensibilidade",
      "Risco de colite associada a Clostridioides difficile"
    ],
    "doseUsualReferencia": "Adultos: 1 g a 2 g uma vez ao dia ou dividido conforme gravidade e prescrição. Dose máxima usual: 4 g/dia. Pediatria: calcular por peso conforme indicação.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV: reconstituir e diluir conforme bula; infundir geralmente em 30 minutos. IM: reconstituir com diluente apropriado conforme apresentação.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% para diluição EV. Não usar soluções contendo cálcio, como Ringer Lactato/Hartmann, pelo risco de precipitação.",
    "cuidadosRapidosEnfermagem": [
      "Investigar alergia a betalactâmicos.",
      "Não misturar com soluções contendo cálcio.",
      "Observar sinais de reação alérgica.",
      "Monitorar diarreia importante durante ou após uso.",
      "Respeitar tempo de infusão e diluição da bula."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de ceftriaxone sodium",
      "dose": "DailyMed/NIH - ceftriaxone sodium injection",
      "vias": "DailyMed/NIH - ceftriaxone sodium injection",
      "diluicao": "DailyMed/NIH - ceftriaxone sodium injection",
      "compatibilidadeSF09": "DailyMed/NIH - ceftriaxone sodium injection",
      "efeitosAdversos": "Bula profissional",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 50,
      "maxDiariaMg": 4000,
      "observacao": "Dose pediátrica usual de 25-50 mg/kg/dia, dividida em 1-2 doses. Dose máxima diária de 4g."
    }
  },
  {
    "id": "cefalexina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefalexina",
    "nomesComerciais": [
      "Keflex",
      "Cefalexina"
    ],
    "indicacaoResumo": "Cefalosporina oral usada para infecções bacterianas sensíveis, como pele, partes moles, vias respiratórias, otite e trato urinário.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Náuseas",
      "Vômitos",
      "Dispepsia",
      "Dor abdominal",
      "Rash",
      "Reação de hipersensibilidade"
    ],
    "doseUsualReferencia": "Adultos e pacientes ≥15 anos: 250 mg a cada 6 h ou 500 mg a cada 12 h, conforme prescrição. Pediatria: dose por peso conforme bula.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Não se aplica para cápsulas/comprimidos. Suspensão oral deve ser reconstituída conforme orientação do fabricante.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica para uso oral.",
    "cuidadosRapidosEnfermagem": [
      "Investigar alergia a cefalosporinas e penicilinas.",
      "Orientar conclusão do tratamento conforme prescrição.",
      "Monitorar diarreia importante ou persistente.",
      "Se suspensão, conferir preparo, validade após reconstituição e armazenamento."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - cephalexin capsule",
      "dose": "DailyMed/NIH - cephalexin capsule",
      "vias": "DailyMed/NIH - cephalexin capsule",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - cephalexin capsule",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 12.5,
      "maxMgKg": 25,
      "maxDiariaMg": 4000,
      "observacao": "A dose pediátrica é calculada por peso (25-50 mg/kg/dia divididos em 4 doses). Dose máxima diária de 4g."
    }
  },
  {
    "id": "amoxicilina-clavulanato",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Amoxicilina + clavulanato",
    "nomesComerciais": [
      "Clavulin",
      "Augmentin",
      "Amoxicilina + clavulanato"
    ],
    "indicacaoResumo": "Antibiótico betalactâmico associado a inibidor de betalactamase, usado para infecções bacterianas sensíveis.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Náuseas",
      "Vômitos",
      "Rash",
      "Urticária",
      "Vaginite",
      "Risco de reação alérgica",
      "Risco de diarreia associada a Clostridioides difficile"
    ],
    "doseUsualReferencia": "Adultos: apresentações comuns incluem 500/125 mg a cada 8 h ou 875/125 mg a cada 12 h, conforme prescrição e indicação. Pediatria: calcular pelo componente amoxicilina e conforme apresentação.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Comprimidos: não se aplica. Suspensão oral: reconstituir conforme orientação do fabricante.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica para uso oral.",
    "cuidadosRapidosEnfermagem": [
      "Investigar alergia a penicilinas/cefalosporinas.",
      "Administrar preferencialmente no início da refeição quando indicado para reduzir intolerância gastrointestinal.",
      "Orientar conclusão do tratamento conforme prescrição.",
      "Monitorar diarreia intensa, rash ou sinais de alergia.",
      "Conferir concentração da suspensão pediátrica para evitar erro de dose."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de amoxicillin/clavulanate potassium",
      "dose": "DailyMed/NIH - amoxicillin and clavulanate potassium",
      "vias": "DailyMed/NIH - amoxicillin and clavulanate potassium",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - amoxicillin and clavulanate potassium",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 45,
      "maxDiariaMg": 4000,
      "observacao": "Pediatria: 25-45 mg/kg/dia dividido em 3 doses. Adultos: 500/125mg 8/8h ou 875/125mg 12/12h. Máx 4g/dia."
    }
  },
  {
    "id": "azitromicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Azitromicina",
    "nomesComerciais": [
      "Zitromax",
      "Azi",
      "Azitromicina"
    ],
    "indicacaoResumo": "Macrolídeo usado para infecções bacterianas sensíveis, principalmente respiratórias, pele/partes moles e algumas ISTs conforme protocolo.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Náuseas",
      "Dor abdominal",
      "Vômitos",
      "Elevação de enzimas hepáticas",
      "Risco de prolongamento do intervalo QT",
      "Reações alérgicas"
    ],
    "doseUsualReferencia": "Adultos: esquemas comuns incluem 500 mg 1x/dia por 3 dias ou 500 mg no 1º dia seguido de 250 mg/dia do 2º ao 5º dia, conforme indicação e prescrição.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: não se aplica. EV: reconstituir e diluir conforme bula; administrar por infusão EV, geralmente por pelo menos 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser diluída conforme bula/protocolo. Evitar concentração elevada na infusão pelo risco de reação local.",
    "cuidadosRapidosEnfermagem": [
      "Verificar alergia a macrolídeos.",
      "Atenção a histórico de arritmia, QT longo ou uso de medicamentos que prolongam QT.",
      "Monitorar sintomas gastrointestinais.",
      "Na via EV, respeitar concentração e tempo de infusão.",
      "Orientar conclusão do tratamento conforme prescrição."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de azithromycin",
      "dose": "DailyMed/NIH - azithromycin",
      "vias": "DailyMed/NIH - azithromycin injection/tablet",
      "diluicao": "DailyMed/NIH - azithromycin injection",
      "compatibilidadeSF09": "Bula profissional/protocolo institucional",
      "efeitosAdversos": "DailyMed/NIH - azithromycin",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 30,
      "maxDiariaMg": 1000,
      "observacao": "Risco de prolongamento do intervalo QT. Administrar com alimentos para reduzir efeitos gastrointestinais. Monitorar função hepática em casos de insuficiência grave."
    }
  },
  {
    "id": "metronidazol",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Metronidazol",
    "nomesComerciais": [
      "Flagyl",
      "Metronidazol"
    ],
    "indicacaoResumo": "Antimicrobiano usado para infecções por anaeróbios e protozoários sensíveis, conforme protocolo.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Gosto metálico",
      "Dor abdominal",
      "Diarreia",
      "Cefaleia",
      "Tontura",
      "Neuropatia periférica em uso prolongado",
      "Reação tipo dissulfiram com álcool"
    ],
    "doseUsualReferencia": "Adultos: esquema comum de 500 mg VO/EV a cada 8 h, conforme indicação, prescrição e protocolo. Ajustar conforme quadro clínico.",
    "viasAdministracao": [
      "VO",
      "EV",
      "Vaginal"
    ],
    "preparoDiluicao": "EV: muitas apresentações vêm prontas para infusão. Não misturar com outros medicamentos na mesma solução sem confirmar compatibilidade.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Apresentações EV podem vir em solução pronta compatível com infusão. Se houver necessidade de diluição, seguir bula/protocolo institucional.",
    "cuidadosRapidosEnfermagem": [
      "Orientar evitar álcool durante o uso e por período definido em protocolo.",
      "Monitorar náuseas, diarreia e dor abdominal.",
      "Atenção a sintomas neurológicos em uso prolongado.",
      "Respeitar tempo de infusão EV.",
      "Orientar conclusão do tratamento conforme prescrição."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "moderado",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "Bula profissional, Rename e protocolo institucional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de metronidazole",
      "dose": "Bula profissional/protocolo institucional",
      "vias": "Bula profissional",
      "diluicao": "Bula profissional/protocolo institucional",
      "compatibilidadeSF09": "Bula profissional/protocolo institucional",
      "efeitosAdversos": "Bula profissional de metronidazole",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 7.5,
      "maxMgKg": 15,
      "maxDiariaMg": 4000,
      "observacao": "Dose usual adulto 500 mg q8h. Pediátrico 7.5-15 mg/kg/dose. Máx. diário 4000 mg. Ajustar em disfunção hepática e renal. Evitar álcool."
    }
  },
  {
    "id": "losartana",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Losartana",
    "nomesComerciais": [
      "Cozaar",
      "Aradois",
      "Losartana"
    ],
    "indicacaoResumo": "Antagonista do receptor de angiotensina II usado para hipertensão arterial e outras indicações cardiovasculares/renais conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Tontura",
      "Hipotensão",
      "Hipercalemia",
      "Alteração da função renal",
      "Congestão nasal",
      "Dor lombar"
    ],
    "doseUsualReferencia": "Adultos: dose inicial usual de 50 mg 1x/dia; pode variar de 25 mg a 100 mg/dia conforme resposta, indicação e prescrição.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Não se aplica para uso oral.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica para uso oral.",
    "cuidadosRapidosEnfermagem": [
      "Verificar PA antes da administração quando indicado.",
      "Monitorar tontura e hipotensão postural.",
      "Acompanhar potássio e função renal em pacientes de risco.",
      "Atenção ao uso conjunto com suplementos de potássio ou poupadores de potássio.",
      "Contraindicada na gestação."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - losartan potassium",
      "dose": "DailyMed/NIH - losartan potassium",
      "vias": "DailyMed/NIH - losartan potassium",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - losartan potassium",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Monitorar pressão arterial e função renal, especialmente no início do tratamento e ao ajustar a dose. Risco de hipotensão."
    }
  },
  {
    "id": "captopril",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Captopril",
    "nomesComerciais": [
      "Capoten",
      "Captopril"
    ],
    "indicacaoResumo": "Inibidor da ECA usado para hipertensão arterial, insuficiência cardíaca e outras indicações cardiovasculares conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Tosse seca",
      "Hipotensão",
      "Tontura",
      "Rash",
      "Hipercalemia",
      "Alteração da função renal",
      "Angioedema raro, porém grave"
    ],
    "doseUsualReferencia": "Adultos: dose inicial usual de 25 mg 2 a 3 vezes ao dia para hipertensão, com ajuste progressivo conforme resposta e prescrição. Dose máxima de referência: 450 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Não se aplica para uso oral.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica para uso oral.",
    "cuidadosRapidosEnfermagem": [
      "Verificar PA antes da administração quando indicado.",
      "Monitorar tontura, hipotensão e tosse seca.",
      "Acompanhar função renal e potássio em pacientes de risco.",
      "Observar sinais de angioedema: edema de face, lábios, língua ou dificuldade respiratória.",
      "Contraindicado na gestação."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de captopril",
      "dose": "DailyMed/NIH - captopril",
      "vias": "DailyMed/NIH - captopril",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - captopril",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 450,
      "observacao": "Monitorar função renal e eletrólitos. Risco de hipotensão na primeira dose, especialmente em pacientes com depleção de volume."
    }
  },
  {
    "id": "furosemida",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Furosemida",
    "nomesComerciais": [
      "Lasix",
      "Furosemida"
    ],
    "indicacaoResumo": "Diurético de alça usado para edema, congestão e hipertensão em situações específicas conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Hipocalemia",
      "Hiponatremia",
      "Desidratação",
      "Hipotensão",
      "Aumento de creatinina",
      "Hiperuricemia",
      "Ototoxicidade, principalmente com doses elevadas ou administração rápida"
    ],
    "doseUsualReferencia": "Adultos: VO 20 mg a 80 mg conforme indicação. EV/IM: referência inicial comum de 20 mg a 40 mg, com ajuste conforme resposta, prescrição e protocolo.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV: administrar lentamente. Pode ser administrada sem diluição ou diluída conforme protocolo institucional. Evitar misturar com outros medicamentos na mesma seringa/linha sem compatibilidade.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser usada com SF 0,9% conforme protocolo. Administrar EV lentamente para reduzir risco de ototoxicidade.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar PA, diurese, balanço hídrico e eletrólitos.",
      "Atenção a hipocalemia e desidratação.",
      "Observar tontura e hipotensão.",
      "Evitar administração EV rápida.",
      "Registrar débito urinário e resposta clínica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de furosemide",
      "dose": "Bula profissional/protocolo institucional",
      "vias": "DailyMed/NIH - furosemide injection",
      "diluicao": "Bula profissional/protocolo institucional",
      "compatibilidadeSF09": "Protocolo institucional",
      "efeitosAdversos": "DailyMed/NIH - furosemide injection",
      "altoRisco": "Não classificada como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 2,
      "maxDiariaMg": 2400,
      "observacao": "Monitorar eletrólitos e função renal. Evitar infusão IV rápida para prevenir hipotensão e ototoxicidade. Doses elevadas para casos refratários."
    }
  },
  {
    "id": "insulina-regular",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina regular",
    "nomesComerciais": [
      "Humulin R",
      "Novolin R",
      "Insulina Regular"
    ],
    "indicacaoResumo": "Insulina de ação curta usada para controle glicêmico em diabetes e em protocolos hospitalares específicos.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia",
      "Hipocalemia",
      "Ganho de peso",
      "Reação no local da aplicação",
      "Lipodistrofia",
      "Edema",
      "Reações alérgicas"
    ],
    "doseUsualReferencia": "Dose individualizada conforme prescrição, glicemia, dieta, sensibilidade à insulina e protocolo. Não usar dose fixa no app. Para EV/BIC, calcular UI/h apenas conforme prescrição/protocolo.",
    "viasAdministracao": [
      "SC",
      "EV"
    ],
    "preparoDiluicao": "SC: não diluir, salvo orientação específica da bula para diluente próprio. EV: usar somente insulina regular conforme protocolo institucional, geralmente em bomba de infusão.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Para infusão EV hospitalar, é frequentemente preparada em SF 0,9% conforme protocolo. Confirmar concentração, equipo, bomba e rotina local.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco: dupla checagem é recomendada.",
      "Conferir tipo de insulina, concentração, via e horário.",
      "Monitorar glicemia capilar conforme protocolo.",
      "Atenção a sinais de hipoglicemia.",
      "Não confundir regular com NPH ou análogos.",
      "Rodiziar locais de aplicação SC."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "insulina",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e ISMP",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - Humulin R",
      "dose": "DailyMed/NIH - Humulin R e protocolo institucional",
      "vias": "DailyMed/NIH - Humulin R",
      "diluicao": "DailyMed/NIH - Humulin R e protocolo institucional",
      "compatibilidadeSF09": "Protocolo institucional para infusão EV",
      "efeitosAdversos": "DailyMed/NIH - Humulin R",
      "altoRisco": "ISMP - todas as insulinas são medicamentos de alta vigilância"
    }
  },
  {
    "id": "insulina-nph",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina NPH",
    "nomesComerciais": [
      "Humulin N",
      "Novolin N",
      "Insulina NPH"
    ],
    "indicacaoResumo": "Insulina de ação intermediária usada para controle glicêmico conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia",
      "Hipocalemia",
      "Ganho de peso",
      "Reação no local da aplicação",
      "Lipodistrofia",
      "Edema",
      "Reações alérgicas"
    ],
    "doseUsualReferencia": "Dose individualizada conforme prescrição, glicemia, dieta, perfil do paciente e protocolo. Não usar dose fixa no app.",
    "viasAdministracao": [
      "SC"
    ],
    "preparoDiluicao": "Não diluir. Homogeneizar suavemente conforme orientação da bula antes da aplicação. Não administrar EV.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não diluir em SF 0,9%. Insulina NPH é de uso subcutâneo.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco: dupla checagem é recomendada.",
      "Conferir tipo de insulina, concentração, dose e horário.",
      "Não administrar por via EV.",
      "Homogeneizar suavemente antes de aspirar/aplicar.",
      "Monitorar glicemia e sinais de hipoglicemia.",
      "Rodiziar locais de aplicação SC."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "insulina",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e ISMP",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - Humulin N",
      "dose": "DailyMed/NIH - Humulin N e protocolo institucional",
      "vias": "DailyMed/NIH - Humulin N",
      "diluicao": "DailyMed/NIH - Humulin N",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - Humulin N",
      "altoRisco": "ISMP - todas as insulinas são medicamentos de alta vigilância"
    }
  },
  {
    "id": "enoxaparina",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Enoxaparina",
    "nomesComerciais": [
      "Clexane",
      "Versa",
      "Enoxalow",
      "Enoxaparina"
    ],
    "indicacaoResumo": "Heparina de baixo peso molecular usada para profilaxia e tratamento de tromboembolismo, conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Sangramento",
      "Anemia",
      "Trombocitopenia",
      "Equimose",
      "Dor no local da aplicação",
      "Elevação de transaminases",
      "Hematoma"
    ],
    "doseUsualReferencia": "Profilaxia comum em adultos: 40 mg SC 1x/dia ou 30 mg SC 12/12 h conforme risco/protocolo. Tratamento: esquemas por peso, como 1 mg/kg SC 12/12 h, conforme indicação. Ajustar em insuficiência renal.",
    "viasAdministracao": [
      "SC"
    ],
    "preparoDiluicao": "Seringa preenchida: não diluir. Administrar por via subcutânea profunda. Não administrar IM.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não diluir em SF 0,9%. Não administrar por via intramuscular.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco: atenção à dose e apresentação.",
      "Avaliar sinais de sangramento.",
      "Não massagear o local após aplicação.",
      "Aplicar preferencialmente em tecido subcutâneo abdominal, conforme protocolo.",
      "Monitorar plaquetas quando indicado.",
      "Ajustar/alertar equipe em insuficiência renal conforme prescrição."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula profissional de enoxaparin sodium",
      "dose": "Bula profissional/protocolo institucional",
      "vias": "DailyMed/NIH - enoxaparin sodium",
      "diluicao": "DailyMed/NIH - enoxaparin sodium",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH - enoxaparin sodium",
      "altoRisco": "ISMP - anticoagulantes são medicamentos de alta vigilância"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.4,
      "maxMgKg": 1.5,
      "maxDiariaMg": null,
      "observacao": "Dose varia por indicação e peso. Ajustar em insuficiência renal. Monitorar sinais de sangramento e, se indicado, níveis de anti-Xa."
    }
  },
  {
    "id": "adrenalina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Adrenalina",
    "nomesComerciais": [
      "Adrenalin",
      "Epinefrina",
      "Adrenalina"
    ],
    "indicacaoResumo": "Agonista adrenérgico usado em anafilaxia, parada cardiorrespiratória e choque, conforme protocolo.",
    "efeitosAdversosPrincipais": [
      "Palpitações",
      "Taquicardia",
      "Tremores",
      "Ansiedade",
      "Sudorese",
      "Hipertensão",
      "Arritmias",
      "Isquemia tecidual por extravasamento"
    ],
    "doseUsualReferencia": "Anafilaxia: adultos 0,3 mg a 0,5 mg IM na face anterolateral da coxa, podendo repetir a cada 5 a 10 min se necessário. Crianças: 0,01 mg/kg IM, máximo 0,3 mg. Choque/PCR: seguir protocolo ACLS/PALS/institucional.",
    "viasAdministracao": [
      "IM",
      "SC",
      "EV",
      "IO"
    ],
    "preparoDiluicao": "Anafilaxia IM: não diluir. Infusão EV: diluir conforme bula/protocolo, com atenção à concentração. PCR: seguir apresentação e protocolo de emergência.",
    "podeDiluirEmSF09": null,
    "observacaoSobreSoro": "Para infusão, algumas bulas orientam diluição em solução glicosada; seguir apresentação disponível e protocolo institucional. Não improvisar concentração.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco: dupla checagem sempre que possível.",
      "Diferenciar concentração para IM, EV, PCR e infusão.",
      "Na anafilaxia, via IM na coxa é a via de referência.",
      "Monitorar PA, FC, ECG e perfusão.",
      "Evitar extravasamento em infusão EV.",
      "Não administrar em extremidades/dígitos por risco de isquemia."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "emergencia",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, ISMP e protocolos de emergência",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - epinephrine injection",
      "dose": "DailyMed/NIH - epinephrine injection",
      "vias": "DailyMed/NIH - epinephrine injection",
      "diluicao": "DailyMed/NIH - epinephrine injection e protocolo institucional",
      "compatibilidadeSF09": "Dependente da apresentação/protocolo",
      "efeitosAdversos": "DailyMed/NIH - epinephrine injection",
      "altoRisco": "ISMP - agonistas adrenérgicos são medicamentos de alta vigilância"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.01,
      "maxMgKg": 0.01,
      "maxDiariaMg": null,
      "observacao": "Dose IM para anafilaxia. Em crianças, dose máxima única de 0,3 mg. Para PCR/choque, seguir protocolos ACLS/PALS. Monitorar rigorosamente."
    }
  },
  {
    "id": "noradrenalina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Noradrenalina",
    "nomesComerciais": [
      "Levophed",
      "Norepinefrina",
      "Noradrenalina"
    ],
    "indicacaoResumo": "Vasopressor usado em choque e hipotensão grave, especialmente em ambiente monitorizado.",
    "efeitosAdversosPrincipais": [
      "Hipertensão",
      "Bradicardia reflexa",
      "Arritmias",
      "Isquemia periférica",
      "Necrose por extravasamento",
      "Ansiedade",
      "Cefaleia",
      "Dificuldade respiratória"
    ],
    "doseUsualReferencia": "Infusão EV contínua titulada conforme PAM/alvo hemodinâmico e protocolo institucional. Não usar dose fixa; calcular em mcg/min ou mcg/kg/min conforme prescrição.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Diluir para infusão contínua conforme apresentação, prescrição e protocolo institucional. Usar bomba de infusão. Preferir acesso venoso central quando possível.",
    "podeDiluirEmSF09": null,
    "observacaoSobreSoro": "Compatibilidade depende da apresentação. Há apresentações prontas em SF 0,9%, mas concentrados podem exigir diluente específico. Seguir bula/protocolo local.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco: administrar em bomba de infusão.",
      "Monitorar PA, PAM, FC, ECG, perfusão periférica e débito urinário.",
      "Preferir acesso venoso central conforme protocolo.",
      "Vigiar extravasamento e sinais de isquemia.",
      "Não interromper abruptamente sem orientação.",
      "Identificar concentração no equipo/bomba."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, ISMP e protocolos de emergência/UTI",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - norepinephrine bitartrate",
      "dose": "Protocolo institucional/UTI",
      "vias": "DailyMed/NIH - norepinephrine bitartrate",
      "diluicao": "DailyMed/NIH - norepinephrine bitartrate e protocolo institucional",
      "compatibilidadeSF09": "Dependente da apresentação/protocolo",
      "efeitosAdversos": "DailyMed/NIH - norepinephrine bitartrate",
      "altoRisco": "ISMP - agonistas adrenérgicos IV são medicamentos de alta vigilância"
    }
  },
  {
    "id": "salbutamol",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Salbutamol",
    "nomesComerciais": [
      "Aerolin",
      "Ventolin",
      "Salbutamol"
    ],
    "indicacaoResumo": "Broncodilatador beta-2 agonista de curta ação usado para broncoespasmo, asma e DPOC conforme prescrição.",
    "efeitosAdversosPrincipais": [
      "Tremor",
      "Taquicardia",
      "Palpitações",
      "Cefaleia",
      "Tontura",
      "Irritação de garganta",
      "Hipocalemia",
      "Broncoespasmo paradoxal raro"
    ],
    "doseUsualReferencia": "Aerossol: 1 a 2 jatos conforme prescrição, usualmente a cada 4 a 6 h quando necessário. Nebulização: dose conforme apresentação, idade, gravidade e protocolo.",
    "viasAdministracao": [
      "Inalatória",
      "Nebulização",
      "VO"
    ],
    "preparoDiluicao": "Aerossol: não diluir. Nebulização: solução pode ser diluída em SF 0,9% até volume final conforme prescrição/protocolo.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Na nebulização, SF 0,9% é usado como diluente conforme prescrição e volume final desejado.",
    "cuidadosRapidosEnfermagem": [
      "Avaliar FR, SpO2, ausculta e esforço respiratório antes e após.",
      "Monitorar FC e tremores.",
      "Atenção a hipocalemia em doses repetidas/nebulizações frequentes.",
      "Orientar técnica correta do inalador.",
      "Observar piora paradoxal do broncoespasmo."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "nebulizacao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - albuterol/salbutamol",
      "dose": "DailyMed/NIH - albuterol sulfate",
      "vias": "DailyMed/NIH - albuterol sulfate",
      "diluicao": "Bula profissional/protocolo institucional",
      "compatibilidadeSF09": "Protocolo de nebulização",
      "efeitosAdversos": "DailyMed/NIH - albuterol sulfate",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.15,
      "maxMgKg": 0.25,
      "maxDiariaMg": 30,
      "observacao": "Dose e via variam por idade e gravidade. Inalação é preferível. Monitorar taquicardia, tremores. Doses elevadas ou frequentes aumentam risco de efeitos adversos."
    }
  },
  {
    "id": "omeprazol",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Omeprazol",
    "nomesComerciais": [
      "Losec",
      "Gastrium",
      "Omezolan",
      "Omeprazol"
    ],
    "indicacaoResumo": "Inibidor da bomba de prótons usado para refluxo, úlcera, gastrite e proteção gástrica em situações indicadas.",
    "efeitosAdversosPrincipais": [
      "Cefaleia",
      "Dor abdominal",
      "Náuseas",
      "Diarreia",
      "Constipação",
      "Flatulência",
      "Risco de hipomagnesemia em uso prolongado",
      "Risco de deficiência de vitamina B12 em uso prolongado"
    ],
    "doseUsualReferencia": "Adultos: 20 mg 1x/dia em muitas indicações. Pode variar para 40 mg/dia ou esquemas específicos conforme diagnóstico, prescrição e protocolo.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: cápsulas de liberação retardada não devem ser trituradas. EV: reconstituir/diluir conforme apresentação e bula específica.",
    "podeDiluirEmSF09": null,
    "observacaoSobreSoro": "Para apresentação EV, compatibilidade e diluente dependem do fabricante. Seguir bula da apresentação disponível.",
    "cuidadosRapidosEnfermagem": [
      "Administrar VO preferencialmente antes da refeição quando indicado.",
      "Não triturar cápsulas/grânulos de liberação retardada.",
      "Observar diarreia persistente, dor abdominal importante ou sinais de reação alérgica.",
      "Em uso prolongado, atenção a magnésio, vitamina B12 e risco de infecções gastrointestinais.",
      "Conferir apresentação antes de preparar EV."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-20",
    "fonte": "DailyMed/NIH, Rename e bula profissional",
    "fontesClinicas": {
      "indicacao": "DailyMed/NIH - omeprazole delayed-release",
      "dose": "DailyMed/NIH - omeprazole delayed-release",
      "vias": "DailyMed/NIH - omeprazole delayed-release e bula profissional",
      "diluicao": "Bula da apresentação EV",
      "compatibilidadeSF09": "Dependente da apresentação",
      "efeitosAdversos": "DailyMed/NIH - omeprazole delayed-release",
      "altoRisco": "Não classificado como alto risco geral pelo ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.7,
      "maxMgKg": 2,
      "maxDiariaMg": 40,
      "observacao": "Dose máxima diária para a maioria das indicações é 40 mg. Doses pediátricas são ajustadas por peso/idade. Doses maiores para condições específicas."
    }
  },
  {
    "id": "propofol",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Propofol",
    "nomesComerciais": [
      "Diprivan",
      "Provive",
      "Propovan"
    ],
    "indicacaoResumo": "Anestésico venoso de curta duração usado para indução e manutenção de anestesia geral e sedação em UTI.",
    "efeitosAdversosPrincipais": [
      "Hipotensão",
      "Depressão respiratória",
      "Apneia",
      "Dor no local da injeção",
      "Bradicardia",
      "Síndrome da infusão do propofol (em altas doses ou uso prolongado)"
    ],
    "doseUsualReferencia": "Indução anestésica em adultos saudáveis: 1,5 a 2,5 mg/kg EV. Sedação em UTI: infusão contínua de 0,3 a 4,0 mg/kg/h, conforme protocolo.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Geralmente administrado puro (10 mg/mL). Se necessário diluir, usar SG 5% conforme orientação do fabricante e usar equipo sem filtro padrão.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Na maioria dos casos, não se dilui em SF 0,9%. Diluição, quando estritamente necessária, recomenda SG 5%. Incompatível com muitas soluções; infundir isoladamente preferencialmente.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de alto risco (ISMP).",
      "Uso exclusivo por profissionais treinados em via aérea avançada.",
      "Monitorar continuamente PA, FC, FR e SpO2.",
      "Trocar equipo e frasco a cada 12 horas (devido ao veículo lipídico que favorece crescimento bacteriano).",
      "Avaliar nível de sedação e sinais de hipotensão graves."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de propofol",
      "dose": "DailyMed/NIH - propofol injection",
      "vias": "DailyMed/NIH - propofol injection",
      "diluicao": "DailyMed/NIH e protocolo institucional",
      "compatibilidadeSF09": "Bula profissional",
      "efeitosAdversos": "DailyMed/NIH - propofol injection",
      "altoRisco": "ISMP - sedativos moderados/profundos de uso EV são de alta vigilância"
    },
    "faixaDoseSegura": {
      "minMgKg": 1.5,
      "maxMgKg": 2.5,
      "observacao": "Monitorar rigorosamente sinais vitais. Risco de hipotensão e depressão respiratória. Evitar infusões prolongadas em altas doses devido ao risco de PRIS."
    }
  },
  {
    "id": "cetamina",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Cetamina",
    "nomesComerciais": [
      "Ketalar",
      "Ketamin"
    ],
    "indicacaoResumo": "Anestésico dissociativo usado para indução anestésica, sedoanalgesia e em manejo de dor refratária.",
    "efeitosAdversosPrincipais": [
      "Hipertensão",
      "Taquicardia",
      "Aumento de secreções (sialorreia)",
      "Reações de emergência (alucinações, delírio, agitação)",
      "Aumento da pressão intracraniana (em alguns contextos)"
    ],
    "doseUsualReferencia": "Indução EV: 1 a 2 mg/kg. Sedoanalgesia IM: 2 a 4 mg/kg. As doses variam conforme objetivo e associação medicamentosa.",
    "viasAdministracao": [
      "EV",
      "IM",
      "IN"
    ],
    "preparoDiluicao": "EV: pode ser infundida pura ou diluída em SF 0,9% ou SG 5% para obter concentração menor (ex: 1 mg/mL ou 2 mg/mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com diluição em SF 0,9%. Infusão muito rápida aumenta o risco de depressão respiratória.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar sinais vitais (PA, FC, SpO2).",
      "Proporcionar ambiente calmo durante o despertar para reduzir delírio.",
      "Pode causar rigidez muscular e sialorreia.",
      "Observar padrão respiratório."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de ketamine hydrochloride",
      "dose": "DailyMed/NIH - ketamine injection",
      "vias": "DailyMed/NIH - ketamine injection",
      "diluicao": "DailyMed/NIH e protocolo",
      "compatibilidadeSF09": "Compatível com SF 0,9%",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - sedativos de uso EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 4,
      "maxDiariaMg": null,
      "observacao": "Doses variam por indicação e via. Titular cuidadosamente e monitorar sinais vitais e nível de sedação. Risco de reações de emergência."
    }
  },
  {
    "id": "etomidato",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Etomidato",
    "nomesComerciais": [
      "Hypnomidate",
      "Etomidato"
    ],
    "indicacaoResumo": "Agente hipnótico não barbitúrico usado para indução de anestesia geral, com perfil de estabilidade hemodinâmica.",
    "efeitosAdversosPrincipais": [
      "Mioclonias (movimentos musculares involuntários)",
      "Dor no local da injeção",
      "Náuseas e vômitos no despertar",
      "Supressão adrenal (inibição da biossíntese de esteroides)",
      "Apneia transitória"
    ],
    "doseUsualReferencia": "Indução anestésica adultos/pediatria: 0,2 a 0,3 mg/kg administrados por via EV durante 30 a 60 segundos.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Administrar não diluído (2 mg/mL). Ocasionalmente, para reduzir a dor local, injeta-se em veia calibrosa.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Geralmente administrado puro, sem diluição em SF 0,9%.",
    "cuidadosRapidosEnfermagem": [
      "Alto risco: requer material de intubação pronto.",
      "Avisar ao paciente sobre possível ardor/dor na veia.",
      "Estar atento para aparecimento de movimentos mioclônicos transitórios.",
      "Monitorar sinais vitais rigorosamente.",
      "Evitar o uso em infusões contínuas prolongadas pelo risco de falência adrenal."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de etomidate",
      "dose": "DailyMed/NIH - etomidate injection",
      "vias": "DailyMed/NIH",
      "diluicao": "Uso não diluído",
      "compatibilidadeSF09": "Não aplicável",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - anestésicos/sedativos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.2,
      "maxMgKg": 0.3,
      "observacao": "Dose única para indução. Administrar EV lentamente (30-60s) para minimizar dor no local e mioclonias. Monitorar supressão adrenal pós-dose."
    }
  },
  {
    "id": "rocuronio",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Rocurônio",
    "nomesComerciais": [
      "Esmeron",
      "Rocurônio"
    ],
    "indicacaoResumo": "Bloqueador neuromuscular não despolarizante usado para intubação endotraqueal e relaxamento muscular em cirurgias/UTI.",
    "efeitosAdversosPrincipais": [
      "Apneia prolongada",
      "Broncoespasmo (raro)",
      "Taquicardia transitória",
      "Hipotensão",
      "Dor no local da injeção",
      "Risco de anafilaxia"
    ],
    "doseUsualReferencia": "Dose padrão para intubação EV em adultos: 0,6 mg/kg. Dose para sequência rápida de intubação: 0,9 a 1,2 mg/kg.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Pode ser usado puro (10 mg/mL) ou diluído em SF 0,9% ou SG 5% para infusão contínua em UTI.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Não administrar em caso de hipersensibilidade prévia.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP): Causa PARADA RESPIRATÓRIA. Jamais administrar em paciente acordado/sem sedação.",
      "Garantir via aérea definitiva e ventilação manual antes do uso.",
      "Reverter, se necessário e houver indicação médica, com Sugamadex ou Neostigmina.",
      "Guardar em geladeira (2°C a 8°C), mas resiste em temperatura ambiente por algumas semanas (ver bula)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de rocuronium bromide",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - TODOS os bloqueadores neuromusculares"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.6,
      "maxMgKg": 1.2,
      "maxDiariaMg": null,
      "observacao": "Requer ventilação mecânica e monitoramento contínuo. Antídoto (Sugamadex) deve estar disponível. Ajustar dose em disfunção hepática/renal."
    }
  },
  {
    "id": "succinilcolina",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Succinilcolina",
    "nomesComerciais": [
      "Quelicin",
      "Succinilcolina"
    ],
    "indicacaoResumo": "Bloqueador neuromuscular despolarizante de ultracurta duração para intubação em sequência rápida.",
    "efeitosAdversosPrincipais": [
      "Fasciculações musculares",
      "Mialgia pós-operatória",
      "Hipercalemia severa",
      "Bradicardia (especialmente em crianças ou doses repetidas)",
      "Hipertermia maligna (risco vital)",
      "Aumento da pressão intraocular, intragástrica e intracraniana"
    ],
    "doseUsualReferencia": "Adultos EV para intubação em sequência rápida: 1 a 1,5 mg/kg. Crianças (se uso estrito indicado): dose maior em lactentes. Em IM: 3 a 4 mg/kg (dose rara, apenas emergência sem acesso).",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "Dependendo da apresentação (frasco-ampola com pó ou ampola líquida). Se necessário, diluir conforme bula.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Em geral, pode ser compatível com SF 0,9%. Ação rápida; não se destina a infusões prolongadas.",
    "cuidadosRapidosEnfermagem": [
      "ALTO RISCO: Causa PARALISIA RESPIRATÓRIA IMEDIATA.",
      "Contraindicado em grandes queimados, politrauma recente crônico, miopatias, hipercalemia prévia.",
      "Atenção para histórico de hipertermia maligna (gatilho potente).",
      "Ter atropina preparada (risco de bradicardia intensa).",
      "Jamais usar sem via aérea avançada garantida."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de succinylcholine chloride",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - TODOS os bloqueadores neuromusculares"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 4,
      "observacao": "Bloqueador neuromuscular de ultracurta duração. Uso EV para intubação rápida. Dose IM (3-4 mg/kg) apenas em emergências sem acesso EV. Requer ventilação."
    }
  },
  {
    "id": "fentanil",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Fentanil",
    "nomesComerciais": [
      "Fentanest",
      "Fentanil"
    ],
    "indicacaoResumo": "Opioide sintético potente para analgesia intraoperatória, sedoanalgesia em UTI e tratamento da dor severa.",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória grave",
      "Rigidez torácica (tórax lenhoso) em injeção rápida",
      "Hipotensão",
      "Bradicardia",
      "Náuseas e vômitos",
      "Prurido (frequente)",
      "Retenção urinária"
    ],
    "doseUsualReferencia": "Indução/analgesia: 1 a 2 mcg/kg EV em bolus lento. Sedação em UTI (infusão): de 1 a 5 mcg/kg/h conforme protocolo e titulação. Doses podem variar.",
    "viasAdministracao": [
      "EV",
      "IM",
      "Epidural",
      "Raquidiana",
      "Transdérmico"
    ],
    "preparoDiluicao": "Pode ser infundido puro (50 mcg/mL) ou diluído em SF 0,9% ou SG 5% para infusão contínua em bomba.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Utilizar bomba de infusão contínua para segurança em UTI.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP).",
      "Fazer injeção EV lenta; a infusão rápida pode causar \"tórax lenhoso\" e impedir ventilação.",
      "Monitorar frequência respiratória e saturação de O2 atentamente.",
      "Ter Naloxona disponível no setor.",
      "Adesivo transdérmico: atentar para descarte seguro e troca."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de fentanyl citrate",
      "dose": "DailyMed/NIH e protocolos UTI",
      "vias": "DailyMed/NIH",
      "diluicao": "Protocolo institucional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Analgésicos opioides"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.001,
      "maxMgKg": 0.002,
      "maxDiariaMg": null,
      "observacao": "Opioide potente. Titular dose ao efeito. Monitorar depressão respiratória e bradicardia. Evitar bolus rápido para prevenir rigidez torácica e hipotensão."
    }
  },
  {
    "id": "midazolam",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Midazolam",
    "nomesComerciais": [
      "Dormonid",
      "Midazolam"
    ],
    "indicacaoResumo": "Benzodiazepínico de curta ação para sedação consciente, indução anestésica e sedação em UTI.",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória",
      "Apneia",
      "Hipotensão (sobretudo com opioides ou em idosos)",
      "Sonolência prolongada",
      "Agitação paradoxal (ocasionalmente)",
      "Tromboflebite local"
    ],
    "doseUsualReferencia": "Sedação prévia: 1 a 2 mg EV lento adulto. Infusão UTI: 0,02 a 0,1 mg/kg/h. Individualizar sempre. Cuidado redobrado em idosos e neonatos.",
    "viasAdministracao": [
      "EV",
      "IM",
      "VO",
      "IN"
    ],
    "preparoDiluicao": "EV bolus lento: pode ser puro ou diluído em SF 0,9% (ex: para 1 mg/mL). Infusão: diluir em SF 0,9% ou SG 5% conforme protocolo.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Em infusão contínua, requer bomba e reavaliação periódica do estado neurológico.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (uso EV, ISMP).",
      "Injetar lentamente por via EV. A injeção rápida eleva muito o risco de apneia.",
      "Sempre ter equipamento de reanimação e Flumazenil próximos.",
      "Monitorar estado de consciência e função respiratória e cardiovascular.",
      "Risco severo de hipotensão se usado junto com fentanil ou propofol."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de midazolam hydrochloride",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Sedativos e benzodiazepínicos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.05,
      "maxMgKg": 0.35,
      "maxDiariaMg": null,
      "observacao": "Dose deve ser individualizada e titulada ao efeito. Cuidado redobrado em idosos e neonatos devido à maior sensibilidade e risco de depressão respiratória."
    }
  },
  {
    "id": "dopamina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Dopamina",
    "nomesComerciais": [
      "Revivan",
      "Dopamina"
    ],
    "indicacaoResumo": "Simpatomimético inotrópico e vasopressor usado em choque cardiogênico, choque séptico e hipotensão grave.",
    "efeitosAdversosPrincipais": [
      "Taquicardia",
      "Arritmias ventriculares",
      "Hipertensão severa",
      "Necrose tecidual por extravasamento",
      "Isquemia periférica (em altas doses)"
    ],
    "doseUsualReferencia": "Infusão contínua em UTI (Doses variam de 2 a 20 mcg/kg/min). <5 mcg/kg/min (efeito dopaminérgico); 5-10 mcg/kg/min (efeito beta - inotrópico); >10 mcg/kg/min (efeito alfa - vasopressor).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Deve ser diluída para infusão (geralmente em SG 5% ou SF 0,9%). Ex: 5 ampolas (250 mg) em 200 mL de solução.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Inativada em soluções alcalinas (ex: Bicarbonato de sódio).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Uso estrito em Bomba de Infusão Contínua (BIC).",
      "Administrar preferencialmente em acesso venoso central. O extravasamento causa isquemia severa e necrose.",
      "Monitorar continuamente PA, FC, ritmo cardíaco (ECG) e débito urinário.",
      "Não administrar em bolo.",
      "Desmame deve ser gradual para evitar hipotensão de rebote."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de dopamine hydrochloride",
      "dose": "DailyMed/NIH e protocolos UTI",
      "vias": "DailyMed/NIH",
      "diluicao": "Protocolo institucional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Vasopressores e inotrópicos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.002,
      "maxMgKg": 0.02,
      "observacao": "Dopamina é uma infusão contínua. A dose deve ser titulada conforme resposta clínica e efeitos desejados (dopaminérgico, beta ou alfa). Monitorar rigorosamente."
    }
  },
  {
    "id": "dobutamina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Dobutamina",
    "nomesComerciais": [
      "Dobutrex",
      "Dobutamina"
    ],
    "indicacaoResumo": "Agente inotrópico positivo usado no tratamento de insuficiência cardíaca grave, choque cardiogênico e baixo débito cardíaco.",
    "efeitosAdversosPrincipais": [
      "Taquicardia",
      "Arritmias (extrassístoles, taquicardia ventricular)",
      "Hipertensão ou hipotensão",
      "Cefaleia",
      "Necrose tecidual local por extravasamento"
    ],
    "doseUsualReferencia": "Infusão contínua em UTI, usualmente entre 2 a 20 mcg/kg/min, titulada conforme resposta clínica e parâmetros hemodinâmicos.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Diluir antes do uso (ex: 1 ampola de 250 mg em 230 mL de SG 5% ou SF 0,9%).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Pode apresentar coloração levemente rosada após diluição (oxidação), mas mantém potência (conferir bula).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Uso estrito em Bomba de Infusão Contínua (BIC).",
      "Administrar preferencialmente em acesso venoso central.",
      "Monitorar continuamente PA, FC, ECG, débito urinário e perfusão periférica.",
      "Incompatível na mesma via com soluções alcalinas (bicarbonato, aminofilina).",
      "Pode ocorrer queda de PA se o paciente estiver hipovolêmico; corrigir volemia antes."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de dobutamine",
      "dose": "DailyMed/NIH e protocolos UTI",
      "vias": "DailyMed/NIH",
      "diluicao": "Protocolo institucional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Vasopressores e inotrópicos"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": null,
      "observacao": "Dobutamina é infusão contínua. Dose segura avaliada pela taxa (2-20 mcg/kg/min), titulada conforme resposta. Não há dose única ou máxima diária absoluta em mg."
    }
  },
  {
    "id": "heparina-nao-fracionada",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Heparina não fracionada",
    "nomesComerciais": [
      "Liquemine",
      "Heparina sódica"
    ],
    "indicacaoResumo": "Anticoagulante injetável rápido para profilaxia ou tratamento de eventos tromboembólicos (TEV, TEP, IAM, procedimentos cardiovasculares).",
    "efeitosAdversosPrincipais": [
      "Hemorragia (qualquer sítio)",
      "Trombocitopenia induzida por heparina (HIT)",
      "Reação no local da aplicação",
      "Osteoporose (em uso muito prolongado)",
      "Elevação de transaminases"
    ],
    "doseUsualReferencia": "Profilaxia: usualmente 5.000 UI SC a cada 8h ou 12h. Tratamento Pleno: Bolus EV inicial (ex: 80 UI/kg) seguido de infusão contínua (ex: 18 UI/kg/h) titulada pelo TTPA.",
    "viasAdministracao": [
      "SC",
      "EV"
    ],
    "preparoDiluicao": "SC: aplicar puro profundamente. EV pleno: Infusão contínua deve ser diluída (ex: 25.000 UI em 250 mL de SF 0,9% = 100 UI/mL) em BIC.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% para infusão contínua EV.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Atenção extrema à CONCENTRAÇÃO do frasco (ex: 5.000 UI/mL vs 5.000 UI/0,25mL). Erros são fatais.",
      "SC: Injetar profundo (abdome preferencial), não aspirar antes e não massagear após.",
      "EV pleno: Uso de Bomba de Infusão é mandatório. Monitorar TTPA a cada 6h (ou conforme protocolo) para ajuste.",
      "Ter Protamin (antídoto) disponível para sangramentos graves.",
      "Monitorar plaquetas pelo risco de HIT."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e Protocolos Institucionais",
    "fontesClinicas": {
      "indicacao": "Bula profissional de heparin sodium",
      "dose": "Protocolos de anticoagulação e DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Protocolo institucional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - TODOS os anticoagulantes"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": null,
      "observacao": "Heparina é dosada em Unidades Internacionais (UI), não em mg. A dose terapêutica é individualizada e titulada pelo TTPA. Não há dose máxima diária absoluta."
    }
  },
  {
    "id": "varfarina",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Varfarina",
    "nomesComerciais": [
      "Marevan",
      "Coumadin"
    ],
    "indicacaoResumo": "Anticoagulante oral (antagonista da vitamina K) para profilaxia e tratamento prolongado de trombose, embolia e em portadores de prótese valvar mecânica.",
    "efeitosAdversosPrincipais": [
      "Hemorragias graves",
      "Necrose cutânea (raro, início do tratamento)",
      "Síndrome dos dedos roxos",
      "Interações medicamentosas severas (inúmeras)",
      "Teratogênica (contraindicada na gestação)"
    ],
    "doseUsualReferencia": "VO: Dose inicial típica de 2 a 5 mg/dia, titulada estritamente pelo controle laboratorial do INR/TAP (Alvo geralmente entre 2,0 e 3,0, dependendo da indicação).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Administrar VO, preferencialmente no mesmo horário (geralmente à tarde/noite).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Uso exclusivo oral.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP).",
      "Monitorar INR regularmente. O risco de sangramento é muito alto.",
      "Alertar paciente sobre a importância da dieta estável (vegetais verdes escuros interferem na Vitamina K).",
      "Orientar sobre sinais de sangramento (gengiva, urina, fezes, hematomas espontâneos).",
      "Verificar interações antes de administrar qualquer novo medicamento."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de warfarin sodium",
      "dose": "Ajuste laboratorial (INR)",
      "vias": "DailyMed/NIH",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - TODOS os anticoagulantes"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": null,
      "observacao": "A dose de Varfarina é estritamente titulada pelo INR/TAP. O alvo terapêutico varia conforme a indicação."
    }
  },
  {
    "id": "alteplase",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Alteplase",
    "nomesComerciais": [
      "Actilyse"
    ],
    "indicacaoResumo": "Trombolítico (ativador do plasminogênio tecidual - rt-PA) usado no IAM com supradesnível de ST, AVC isquêmico agudo e TEP maciço.",
    "efeitosAdversosPrincipais": [
      "Sangramento grave (especialmente hemorragia intracraniana)",
      "Sangramento em sítios de punção",
      "Angioedema orolingual (raro)",
      "Reações de hipersensibilidade"
    ],
    "doseUsualReferencia": "AVC isquêmico: 0,9 mg/kg EV (máximo 90 mg) infundido em 1h (10% em bolus no 1º minuto). IAM/TEP: Protocolos variados, como infusão acelerada de até 100 mg (ver protocolo institucional restrito).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Reconstituir com diluente próprio fornecido (água para injeção). Pode ser diluído em SF 0,9% até concentração mínima de 0,2 mg/mL se infusão por bomba.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%, NÃO usar SG 5%. Reconstituir estritamente conforme as instruções do fabricante para evitar precipitação.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO EXTREMO (ISMP).",
      "Exige dupla checagem rigorosa de critérios de inclusão/exclusão (ex: tempo desde os sintomas, exclusão de hemorragia em TC).",
      "Monitoramento neurológico rigoroso e PA invasiva/não-invasiva intensiva (manter PA < 180/105 mmHg no AVCi).",
      "Evitar punções venosas, arteriais, SNE ou SVD não essenciais após o início da infusão.",
      "Sinal verde para parar a infusão imediatamente em caso de cefaleia súbita aguda, piora neurológica ou sangramento maior."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "AHA/ASA Guidelines, ISMP e bula",
    "fontesClinicas": {
      "indicacao": "Bula de alteplase (rt-PA)",
      "dose": "AHA/ASA stroke guidelines e DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula fabricante (Actilyse)",
      "compatibilidadeSF09": "Compatível com SF0,9%; incompatível com SG5%",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Trombolíticos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.9,
      "maxMgKg": 0.9,
      "maxDiariaMg": 90,
      "observacao": "Dose de 0.9 mg/kg EV, máximo 90 mg. 10% em bolus no 1º min, restante em 1h. Para IAM/TEP, seguir protocolo institucional."
    }
  },
  {
    "id": "meropenem",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Meropenem",
    "nomesComerciais": [
      "Meronem",
      "Meropenem"
    ],
    "indicacaoResumo": "Carbapenêmico de amplo espectro usado para infecções intra-abdominais graves, meningite, pneumonia nosocomial e sepse.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Vômitos",
      "Diarreia",
      "Rash cutâneo",
      "Alteração nas enzimas hepáticas",
      "Convulsões (risco maior em insuficiência renal se não houver ajuste de dose)"
    ],
    "doseUsualReferencia": "Adultos: 500 mg a 2 g EV a cada 8h, dependendo do tipo e gravidade da infecção. Ajuste estrito em insuficiência renal.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Reconstituir com água para injeção (geralmente 10 mL para 500 mg). Para infusão, diluir em 50 a 200 mL de SF 0,9% e infundir em 15 a 30 min (ou mais em infusões estendidas).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível preferencialmente com SF 0,9%. A estabilidade da solução diluída é curta (seguir orientações da bula para temperatura ambiente vs. refrigeração).",
    "cuidadosRapidosEnfermagem": [
      "Avaliar alergia a betalactâmicos (penicilinas/cefalosporinas) - risco de reatividade cruzada.",
      "Atenção rigorosa ao horário para manutenção do nível sérico do antibiótico.",
      "Monitorar função renal e comunicar se o débito urinário diminuir.",
      "Atentar para risco de convulsões se paciente com disfunção neurológica prévia ou renal.",
      "Checar protocolo de infusão estendida (ex: 3 horas) em alguns serviços."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de meropenem",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "DailyMed/NIH e protocolo",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Não classificado como alto risco geral"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 40,
      "maxDiariaMg": 6000,
      "observacao": "Ajuste estrito em insuficiência renal. Doses maiores podem ser usadas em meningite e infecções graves."
    }
  },
  {
    "id": "vancomicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Vancomicina",
    "nomesComerciais": [
      "Vancocina",
      "Vancomicina"
    ],
    "indicacaoResumo": "Glicopeptídeo reservado para infecções graves por Gram-positivos resistentes (ex: MRSA), endocardite e colite pseudomembranosa.",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade",
      "Ototoxicidade",
      "Síndrome da infusão do homem vermelho (rubor facial, hipotensão) por infusão rápida",
      "Flebite no local da infusão",
      "Neutropenia (em tratamentos prolongados)"
    ],
    "doseUsualReferencia": "Adultos: 15 a 20 mg/kg EV a cada 8 a 12 horas, baseada na função renal. Para colite por C. difficile: uso oral.",
    "viasAdministracao": [
      "EV",
      "VO"
    ],
    "preparoDiluicao": "EV: Reconstituir com água para injeção e DEPOIS diluir em pelo menos 100 mL de SF 0,9% ou SG 5% para cada 500 mg. NUNCA administrar em bolo direto.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Concentração máxima recomendada para veia periférica é de 5 mg/mL.",
    "cuidadosRapidosEnfermagem": [
      "Infundir MUITO LENTAMENTE (no mínimo de 60 a 90 minutos) para evitar a \"Síndrome do Homem Vermelho\" (hipotensão e rubor por liberação de histamina).",
      "Monitorar a função renal diariamente e atentar para urina/BUN/Creatinina.",
      "Sempre que possível usar acesso venoso central em tratamentos prolongados (muito irritante/vesicante).",
      "Acompanhar vale sérico (vancocinemia) se aplicável na instituição."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 20,
      "maxDiariaMg": 2000,
      "observacao": "Ajuste para função renal pode alterar a frequência. Monitorar vancocinemia em tratamentos longos."
    },
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, ISMP e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de vancomycin",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Não classificado como alto risco pelo ISMP (exceto risco local)"
    }
  },
  {
    "id": "piperacilina-tazobactam",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Piperacilina + tazobactam",
    "nomesComerciais": [
      "Tazocin",
      "Piperacilina Sódica + Tazobactam Sódico"
    ],
    "indicacaoResumo": "Penicilina de amplo espectro com inibidor de betalactamase, para infecções mistas graves, intra-abdominais, pélvicas e nosocomiais.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Erupção cutânea",
      "Flebite local",
      "Alterações plaquetárias/hemorrágicas",
      "Anafilaxia/hipersensibilidade"
    ],
    "doseUsualReferencia": "Adultos (função renal normal): 4,5 g EV a cada 6h ou 8h, dependendo da gravidade.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Reconstituir com diluente compatível, depois diluir em volume de 50 a 150 mL de SF 0,9% ou SG 5%. Infusão usualmente em 30 min, podendo ser estendida para 4h.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Totalmente compatível com SF 0,9%. Incompatível com soluções contendo bicarbonato de sódio ou Ringer Lactato na mesma via na maioria das bulas (conferir fabricante).",
    "cuidadosRapidosEnfermagem": [
      "Avaliar alergia a penicilinas e cefalosporinas.",
      "Atenção rigorosa ao horário em antibióticos tempo-dependentes (infusão estendida se protocolo).",
      "Incompatível com aminoglicosídeos (Amicacina/Gentamicina) no mesmo frasco ou linha (inativação mútua). Lave a via antes e depois.",
      "Monitorar sítio de inserção para sinais de flebite."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH e bula profissional",
    "fontesClinicas": {
      "indicacao": "Bula profissional de piperacillin/tazobactam",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Não aplicável"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": 18000,
      "observacao": "Dose usual 4,5g a cada 6-8h. Ajustar em insuficiência renal. Monitorar função renal e hepática."
    }
  },
  {
    "id": "polimixina-b",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Polimixina B",
    "nomesComerciais": [
      "Polimixina B Sódica"
    ],
    "indicacaoResumo": "Antibiótico da classe das polimixinas, usado para infecções graves por Gram-negativos multirresistentes (ex: Acinetobacter, Pseudomonas, KPC).",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade severa",
      "Neurotoxicidade (tontura, parestesia facial, fraqueza, apneia)",
      "Flebite e tromboflebite",
      "Risco de parada respiratória por bloqueio neuromuscular"
    ],
    "doseUsualReferencia": "A dose EV é em Unidades Internacionais (UI) ou mg, geralmente entre 15.000 a 25.000 UI/kg/dia divididos em 12/12h. Exige acompanhamento rigoroso do peso e função renal.",
    "viasAdministracao": [
      "EV",
      "Inalatória",
      "Intratecal"
    ],
    "preparoDiluicao": "Reconstituir a ampola (500.000 UI) com água para injeção. Depois, diluir em 300 a 500 mL de SG 5% (frequentemente preferível, conforme bula) para infusão EV lenta (60 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Alguns fabricantes alertam preferência por SG 5%, mas o SF 0,9% geralmente é aceito dependendo do protocolo. Sempre verificar a bula específica.",
    "cuidadosRapidosEnfermagem": [
      "Monitoramento rigoroso da função renal (balanço hídrico, uréia, creatinina).",
      "Acompanhar padrão respiratório pelo risco de neurotoxicidade/fraqueza muscular respiratória.",
      "Atenção ao interagir com outros medicamentos nefrotóxicos ou bloqueadores neuromusculares.",
      "Sempre infundir em bomba (nunca em bolus direto)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH e protocolos de controle de infecção",
    "fontesClinicas": {
      "indicacao": "Bula profissional de polymyxin b",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional e protocolo",
      "compatibilidadeSF09": "Consultar fabricante",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Não listado como alto risco ISMP, mas exige alta vigilância clínica"
    },
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 25,
      "maxDiariaMg": null,
      "observacao": "Dose em UI/kg/dia. Monitorar função renal e peso rigorosamente. Ajustar dose conforme clearance de creatinina."
    }
  },
  {
    "id": "cloreto-de-potassio-reposicao",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Cloreto de potássio",
    "nomesComerciais": [
      "KCL (Ampolas)",
      "Cloreto de Potássio Xarope"
    ],
    "indicacaoResumo": "Eletrólito usado para tratamento e profilaxia da hipocalemia (potássio baixo).",
    "efeitosAdversosPrincipais": [
      "Hipercalemia com arritmias graves ou parada cardíaca",
      "Dor, flebite e esclerose no local da injeção EV",
      "Desconforto gástrico e úlcera (uso VO)"
    ],
    "doseUsualReferencia": "Ampolas geralmente contêm KCL 10% ou 19,1%. Dose para reposição EV é titulada baseada em exames laboratoriais.",
    "viasAdministracao": [
      "EV",
      "VO"
    ],
    "preparoDiluicao": "A injeção EV DEVE SER DILUÍDA ANTES DA ADMINISTRAÇÃO (em SF 0,9% ou outra solução compatível) e infundida lentamente. NUNCA fazer em bolus direto.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível e deve ser diluído em SF 0,9% (ou solução prescrita). O limite de concentração para veia periférica costuma ser 40 mEq/L (dependendo do protocolo).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). O KCL concentrado em bolus causa PARADA CARDÍACA FATAL.",
      "Guarde em local separado de outras ampolas idênticas (ex: água bidestilada).",
      "Taxa máxima de infusão EV geralmente é de 10 a 20 mEq/hora com monitorização de ECG e bomba de infusão contínua.",
      "Sinalizar a bomba e o soro contendo KCL claramente.",
      "Orientar o paciente a relatar dor ou ardência no local do acesso venoso imediatamente."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, Bula e protocolos de eletrólitos",
    "fontesClinicas": {
      "indicacao": "Bula profissional e diretrizes",
      "dose": "Dependente de exame",
      "vias": "Bula profissional",
      "diluicao": "ISMP guidelines",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Eletrólitos concentrados"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.5,
      "maxDiariaMg": 2000,
      "observacao": "Dose EV titulada por K+ sérico. Infusão EV lenta (<10 mEq/h) para evitar arritmias. VO: 20-60 mEq/dia."
    }
  },
  {
    "id": "fosfato-de-potassio",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Fosfato de potássio",
    "nomesComerciais": [
      "Fosfato de Potássio"
    ],
    "indicacaoResumo": "Repositor eletrolítico usado primariamente para hipofosfatemia severa.",
    "efeitosAdversosPrincipais": [
      "Hipercalemia severa (possui muito potássio na formulação)",
      "Hiperfosfatemia com consequente hipocalcemia secundária",
      "Calcificações metastáticas nos tecidos",
      "Arritmias cardíacas"
    ],
    "doseUsualReferencia": "Conforme exame laboratorial de fósforo e potássio, diluído e em infusão muito lenta (4 a 6 horas).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Sempre requer grande diluição (ex: em 250 a 500 mL de SF 0,9% ou SG 5%). NUNCA em bolus direto.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Incompatível com soluções que contêm cálcio ou magnésio (forma precipitado inorgânico sólido na via).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO. Fornece fosfato e também potássio (avaliar se o paciente não tem hipercalemia).",
      "NUNCA infundir na mesma via de Ringer Lactato ou Gluconato de Cálcio (formação de cristais de fosfato de cálcio insolúveis que podem embolizar).",
      "Sempre usar Bomba de Infusão Contínua (BIC).",
      "Infusão rápida provoca parada cardíaca ou tetania (por queda do cálcio)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP e protocolo institucional",
    "fontesClinicas": {
      "indicacao": "Bula de repositores",
      "dose": "Dependente de exame",
      "vias": "Somente EV diluído",
      "diluicao": "Protocolo de UTI",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Eletrólitos concentrados"
    }
  },
  {
    "id": "glicose-50",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Glicose 50%",
    "nomesComerciais": [
      "Glicose hipertônica 50%",
      "Ampola de Glicose"
    ],
    "indicacaoResumo": "Solução hipertônica usada no tratamento agudo da hipoglicemia sintomática ou como veículo para insulinoterapia no controle de hipercalemia (solução polarizante).",
    "efeitosAdversosPrincipais": [
      "Flebite e dor no local da injeção",
      "Esclerose de veia (muito concentrado/osmolar)",
      "Hiperglicemia rebote se não acompanhada de carboidrato complexo depois",
      "Hipocalemia",
      "Desidratação celular e diurese osmótica"
    ],
    "doseUsualReferencia": "Hipoglicemia no adulto: 20 a 50 mL de Glicose 50% EV em bolus lento. Na pediatria prefere-se Glicose 10% (0,2 a 0,5 g/kg).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "No adulto, geralmente administrada pura por acesso venoso calibroso com fluxo rápido, seguida de flush de soro para lavar a veia.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser misturada em outras soluções para formar soro glicosado em variadas concentrações.",
    "cuidadosRapidosEnfermagem": [
      "Acesso venoso deve ser excelente e testado com flush antes. O extravasamento causa isquemia e necrose severa de pele (altíssima osmolaridade).",
      "Em caso de dor aguda na infusão, parar e reavaliar.",
      "Sempre lavar a veia com 10 a 20 mL de SF 0,9% após o bolus da glicose.",
      "Reavaliar a glicemia capilar 15 minutos após a administração."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Emergência (ex: ADA)",
    "fontesClinicas": {
      "indicacao": "Diretrizes de manejo de hipoglicemia",
      "dose": "Padrão ACLS / Clínica Médica",
      "vias": "Somente EV estrito",
      "diluicao": "Geralmente puro (bolus lento)",
      "compatibilidadeSF09": "Lavagem com SF obrigatória",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Requer cuidado com acesso venoso e necrose"
    },
    "faixaDoseSegura": {
      "minMgKg": 200,
      "maxMgKg": 500,
      "observacao": "Uso restrito EV. Em pediatria, diluir para 10% a 25% para evitar esclerose venosa e lesão tecidual. Administrar lentamente."
    }
  },
  {
    "id": "amiodarona",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Amiodarona",
    "nomesComerciais": [
      "Ancoron",
      "Amiodarona"
    ],
    "indicacaoResumo": "Antiarrítmico de classe III (bloqueador de canais de potássio), usado para tratar e prevenir taquicardias supraventriculares (ex: FA) e ventriculares (ex: TV/FV) graves.",
    "efeitosAdversosPrincipais": [
      "Hipotensão (principalmente na infusão rápida)",
      "Bradicardia e bloqueios atrioventriculares",
      "Flebite importante em veia periférica",
      "Toxicidade pulmonar, tireoidiana e hepática (uso crônico)",
      "Prolongamento do intervalo QT"
    ],
    "doseUsualReferencia": "Parada Cardíaca (FV/TV sem pulso): 300 mg bolus, seguido de 150 mg. Taquicardias com pulso: Ataque de 150 mg em 10 min, seguido de manutenção de 1 mg/min por 6h, depois 0,5 mg/min.",
    "viasAdministracao": [
      "EV",
      "VO"
    ],
    "preparoDiluicao": "Deve ser diluída exclusivamente em SG 5%. Exemplo ataque: 1 ampola (150 mg) em 100 mL de SG 5%. Infusão de manutenção requer concentrações específicas.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "INCOMPATÍVEL com SF 0,9% (precipita). Diluir APENAS em Soro Glicosado 5%.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO. Usar acesso venoso central em infusões contínuas > 2h ou altas concentrações (altamente flebitogênica).",
      "Não infundir em SF 0,9%. Sempre usar filtro de linha se recomendado pelo fabricante.",
      "Monitorar continuamente pressão arterial e ECG (risco de bradicardia severa e hipotensão se a infusão for rápida).",
      "Em caso de parada cardíaca, o bolus pode ser feito em seringa, mas deve ser seguido por flush (lavagem) de SG 5%."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "AHA Guidelines e Bula",
    "fontesClinicas": {
      "indicacao": "Diretrizes de Suporte Avançado de Vida",
      "dose": "ACLS e Bula",
      "vias": "Bula",
      "diluicao": "Protocolo de compatibilidade intravenosa",
      "compatibilidadeSF09": "Incompatível com cloreto de sódio",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Antiarrítmicos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 5,
      "maxDiariaMg": 2200,
      "observacao": "Medicamento de alta vigilância. Dose máx diária de 2,2g (EV). Infundir preferencialmente em acesso venoso central e monitorar ECG/PA continuamente."
    }
  },
  {
    "id": "insulina-regular",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina regular",
    "nomesComerciais": [
      "Humulin R",
      "Novolin R"
    ],
    "indicacaoResumo": "Insulina humana de ação rápida/curta usada no controle glicêmico de diabetes, emergências hiperglicêmicas (Cetoacidose Diabética, Estado Hiperosmolar) e hipercalemia.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia severa",
      "Hipocalemia (potássio entra na célula junto com a glicose)",
      "Reações locais de injeção",
      "Ganho de peso",
      "Lipodistrofia (se não houver rodízio de sítios SC)"
    ],
    "doseUsualReferencia": "Individualizada. Em cetoacidose (EV): geralmente bolus de 0,1 UI/kg seguido de infusão de 0,1 UI/kg/h. SC: conforme HGT.",
    "viasAdministracao": [
      "SC",
      "EV"
    ],
    "preparoDiluicao": "SC: Pura. EV (Bomba): Geralmente diluída 1 UI/mL (ex: 100 UI em 100 mL de SF 0,9%).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Cerca de 20-80% da insulina pode aderir ao plástico do equipo de infusão inicialmente (alguns protocolos recomendam \"purgar\" 20 a 50 mL da solução pelo equipo antes de conectar ao paciente).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Erro de dose (UI vs mL) pode ser fatal.",
      "Utilizar seringa ESPECÍFICA de insulina para SC. Não aspirar com seringa comum.",
      "É a ÚNICA insulina que pode ser administrada por via intravenosa de rotina em emergências.",
      "Sempre checar a glicemia capilar antes da administração e monitorar sinais de hipoglicemia (sudorese, tremores, taquicardia, confusão).",
      "Realizar dupla checagem na preparação e administração."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "SBD, ADA e ISMP",
    "fontesClinicas": {
      "indicacao": "Diretrizes Sociedade Brasileira de Diabetes",
      "dose": "Protocolos institucionais de hiperglicemia",
      "vias": "DailyMed/NIH",
      "diluicao": "Protocolos de UTI",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Todas as insulinas"
    }
  },
  {
    "id": "tramadol",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Tramadol",
    "nomesComerciais": [
      "Tramal",
      "Sylador"
    ],
    "indicacaoResumo": "Analgésico opioide fraco de ação central para tratamento de dores moderadas a severas, agudas ou crônicas.",
    "efeitosAdversosPrincipais": [
      "Náuseas e vômitos frequentes",
      "Tontura, vertigem",
      "Risco de convulsão (diminui limiar convulsivo)",
      "Síndrome serotoninérgica (se associado a antidepressivos)",
      "Constipação e sonolência"
    ],
    "doseUsualReferencia": "Adultos: 50 a 100 mg EV/IM/VO a cada 6 ou 8 horas. Dose máxima diária usual 400 mg.",
    "viasAdministracao": [
      "EV",
      "IM",
      "VO",
      "SC"
    ],
    "preparoDiluicao": "IM/SC: aplicar puro. EV: Infundir de forma lenta, diluindo em 50 ou 100 mL de SF 0,9% ou SG 5% por 15 a 30 minutos para reduzir risco de náuseas graves.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Infusões EV em bolus puro causam altíssima incidência de vômitos.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar náuseas e administrar antiemético prévio se prescrito.",
      "Orientar o paciente a não levantar bruscamente devido à tontura e hipotensão postural.",
      "Atenção ao risco de rebaixamento de nível de consciência e depressão respiratória (embora menor que a morfina).",
      "Não é recomendado em pacientes com histórico de convulsões não controladas."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional e manuais de dor",
    "fontesClinicas": {
      "indicacao": "Bula de cloridrato de tramadol",
      "dose": "Manuais de analgesia",
      "vias": "Bula",
      "diluicao": "Protocolo institucional",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Geralmente não classificado, mas é opioide e controlado"
    },
    "faixaDoseSegura": {
      "minMgKg": null,
      "maxMgKg": null,
      "maxDiariaMg": 400,
      "observacao": "Ajustar dose em idosos, insuficiência renal/hepática. Monitorar efeitos adversos opioides."
    }
  },
  {
    "id": "ocitocina",
    "grupo": "Obstetrícia e ginecologia",
    "nomeFarmaco": "Ocitocina",
    "nomesComerciais": [
      "Syntocinon",
      "Ocitocina"
    ],
    "indicacaoResumo": "Hormônio uterotônico sintético para indução do trabalho de parto, correção de dinâmica uterina ou profilaxia e tratamento de hemorragia pós-parto (HPP).",
    "efeitosAdversosPrincipais": [
      "Taquissistolia uterina (contrações muito frequentes)",
      "Sofrimento fetal agudo por hiperestimulação",
      "Hipotensão materna aguda (se bólus EV rápido)",
      "Intoxicação hídrica / hiponatremia (em doses altas contínuas devido a efeito antidiurético)",
      "Rotura uterina (raro, uso inadequado)"
    ],
    "doseUsualReferencia": "Indução de parto: inicia com 1 a 2 mUI/min, titulado. Profilaxia HPP (terceiro estágio): 10 UI IM. Tratamento HPP: infusão de 10 a 40 UI em 500 mL a 1000 mL de cristalóide.",
    "viasAdministracao": [
      "IM",
      "EV"
    ],
    "preparoDiluicao": "NUNCA administrar EV em bolus não diluído para indução (risco de arritmias e hipotensão grave). Sempre diluir em BIC para indução (ex: 5 UI em 500 mL de SG 5%).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%, SG 5% ou Ringer Lactato. Em indução, a solução veiculada exige bomba de infusão contínua.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Uso cuidadoso na obstetrícia.",
      "Monitorar rigorosamente a frequência, intensidade e duração das contrações uterinas.",
      "Monitorar continuamente a frequência cardíaca fetal (cardiotocografia).",
      "Ter pronto um tocolítico em caso de hiperestimulação uterina e interrupção imediata da infusão.",
      "Em HPP, a dose IM deve ser feita na coxa assim que houver a expulsão do ombro anterior do bebê."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes OMS, ISMP, e FEBRASGO",
    "fontesClinicas": {
      "indicacao": "Diretrizes FEBRASGO de HPP e indução de parto",
      "dose": "OMS e protocolos materno-infantis",
      "vias": "Bula e manuais",
      "diluicao": "Protocolo obstétrico",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Ocitócicos EV"
    }
  },
  {
    "id": "misoprostol",
    "grupo": "Obstetrícia e ginecologia",
    "nomeFarmaco": "Misoprostol",
    "nomesComerciais": [
      "Prostokos"
    ],
    "indicacaoResumo": "Análogo da prostaglandina E1, potente uterotônico e maturador de colo uterino. Usado em indução de trabalho de parto, abortamento legal/retido e tratamento da HPP.",
    "efeitosAdversosPrincipais": [
      "Febre (transitória) e tremores calafrios",
      "Náuseas, vômitos, diarreia",
      "Hiperestimulação uterina e rotura uterina (se houver cicatriz uterina prévia)",
      "Dor pélvica intensa"
    ],
    "doseUsualReferencia": "Indução (feto vivo): 25 mcg vaginal a cada 6h. Abortamento retido: 200 mcg vaginal. Hemorragia Pós-Parto (HPP): 800 mcg via retal (off-label comum e reconhecido na diretriz da OMS).",
    "viasAdministracao": [
      "Vaginal",
      "Retal",
      "VO",
      "Sublingual"
    ],
    "preparoDiluicao": "Comprimidos de uso exclusivo, não diluir.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Uso não parenteral (não se aplica a soro).",
    "cuidadosRapidosEnfermagem": [
      "No Brasil, o uso obstétrico é restrito ao ambiente hospitalar com rigoroso controle.",
      "CONTRAINDICADO formalmente para indução de parto em pacientes com cesárea prévia ou outra cicatriz uterina (risco de rotura uterina grave).",
      "Informar a paciente sobre efeitos adversos frequentes (febre com tremores e diarreia são esperados e não alérgicos).",
      "O manejo da temperatura e tremores pode ser feito com cobertores e sintomáticos (não é infecção).",
      "Na HPP, as vias sublingual ou retal apresentam rápida absorção para conter o sangramento."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "OMS, MS Brasil e FEBRASGO",
    "fontesClinicas": {
      "indicacao": "Diretrizes Ministério da Saúde (Atenção ao abortamento, HPP)",
      "dose": "Diretrizes OMS / FEBRASGO",
      "vias": "Múltiplas mucosas",
      "diluicao": "Não se aplica",
      "compatibilidadeSF09": "Não se aplica",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Alto risco de rotura uterina"
    }
  },
  {
    "id": "adenosina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Adenosina",
    "nomesComerciais": [
      "Adenocard",
      "Adenosina"
    ],
    "indicacaoResumo": "Antiarrítmico usado na reversão rápida de Taquicardia Supraventricular Paroxística (TSVP) para ritmo sinusal.",
    "efeitosAdversosPrincipais": [
      "Rubor facial e sensação de calor (flush)",
      "Dispneia e sensação de aperto no peito/broncoespasmo",
      "Assistolia transitória (esperada, dura poucos segundos)",
      "Hipotensão transitória"
    ],
    "doseUsualReferencia": "Adultos: 6 mg EV em bolus rápido. Se não reverter em 1-2 minutos, administrar 12 mg EV em bolus rápido (pode repetir os 12 mg uma vez).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Não diluir. Administrar puro em bolus MUITO RÁPIDO (1 a 3 segundos), seguido imediatamente de flush de 20 mL de SF 0,9% e elevação do membro.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "O flush com SF 0,9% é OBRIGATÓRIO após a administração, mas o fármaco não é diluído na seringa.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO. Exige monitorização cardíaca contínua e carrinho de emergência ao lado.",
      "A meia-vida é de menos de 10 segundos! A injeção deve ser o mais proximal possível do coração e extremamente rápida.",
      "Alerte o paciente ANTES de administrar: ele sentirá um forte \"aperto no peito\" ou \"sensação de morte iminente\" (dura segundos).",
      "Você verá uma pausa no ECG (assistolia) que é o efeito terapêutico esperado antes do retorno ao ritmo sinusal."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes ACLS (AHA) e Bula",
    "fontesClinicas": {
      "indicacao": "ACLS - Taquiarritmias com pulso",
      "dose": "ACLS 2020",
      "vias": "Bula profissional",
      "diluicao": "Protocolo de Emergência",
      "compatibilidadeSF09": "Flush obrigatório com SF",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Antiarrítmicos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.2,
      "maxDiariaMg": 30,
      "observacao": "Bolus EV rápido (1-2s) com flush de SF. Pediatria: inicial 0,1 mg/kg (máx 6mg), segunda 0,2 mg/kg (máx 12mg). Monitorização de ECG obrigatória."
    }
  },
  {
    "id": "atropina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Atropina",
    "nomesComerciais": [
      "Sulfato de Atropina"
    ],
    "indicacaoResumo": "Anticolinérgico usado primariamente no tratamento de bradicardia sinusal sintomática, bloqueio AV e intoxicação por organofosforados.",
    "efeitosAdversosPrincipais": [
      "Taquicardia paradoxal (se dose < 0,5 mg no adulto)",
      "Midríase (pupilas dilatadas) e visão turva",
      "Boca seca, retenção urinária e constipação",
      "Confusão mental e delírio (especialmente em idosos)"
    ],
    "doseUsualReferencia": "Bradicardia sintomática: 1 mg EV a cada 3 a 5 min (máximo 3 mg). Intoxicação por organofosforados: doses muito maiores (ex: 2 a 4 mg EV a cada 5-10 min) até atropinização.",
    "viasAdministracao": [
      "EV",
      "IM",
      "Tubo endotraqueal (off-label/restrito)"
    ],
    "preparoDiluicao": "Geralmente administrado puro (bolus direto).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar continuamente frequência cardíaca, pressão arterial e ECG.",
      "Doses inferiores a 0,5 mg podem causar efeito vagotônico paradoxal (bradicardia acentuada).",
      "Não é eficaz em bloqueios AV de 2º grau tipo II ou bloqueio AV total (3º grau). Nestes casos, preparar marcapasso transcutâneo.",
      "Após a reversão da bradicardia, atentar para retenção urinária no cuidado contínuo."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes ACLS (AHA) e Bula",
    "fontesClinicas": {
      "indicacao": "ACLS - Bradicardias",
      "dose": "ACLS 2020",
      "vias": "Bula profissional",
      "diluicao": "Geralmente não diluído",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Não listado, mas crítico em emergência"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.02,
      "maxMgKg": 0.05,
      "maxDiariaMg": 3,
      "observacao": "Dose mínima pediátrica de 0,1mg evita bradicardia reflexa. Máximo de 3mg em bradicardia adulta. Casos de intoxicação admitem doses maiores."
    }
  },
  {
    "id": "lidocaina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Lidocaína",
    "nomesComerciais": [
      "Xylestesin",
      "Xylocaína (Sem vasoconstritor)"
    ],
    "indicacaoResumo": "Anestésico local e antiarrítmico de classe IB, usado em emergências para Fibrilação Ventricular/Taquicardia Ventricular sem pulso (alternativa à Amiodarona).",
    "efeitosAdversosPrincipais": [
      "Sintomas neurológicos: zumbido, dormência ao redor da boca, espasmos musculares",
      "Convulsões severas (Sinal de intoxicação por anestésicos locais)",
      "Hipotensão",
      "Bradicardia e bloqueios"
    ],
    "doseUsualReferencia": "Parada cardíaca: 1 a 1,5 mg/kg EV em bolus. Pode repetir 0,5 a 0,75 mg/kg a cada 5 a 10 min (máximo 3 mg/kg).",
    "viasAdministracao": [
      "EV",
      "Tubo endotraqueal (off-label)"
    ],
    "preparoDiluicao": "O bolus em PCR é feito com Lidocaína 1% ou 2% SEM VASOCONSTRITOR pura. Infusão contínua: diluir em SG 5% ou SF 0,9%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "MÁXIMA ATENÇÃO: NUNCA usar Lidocaína com vasoconstritor (Epinefrina) por via intravenosa.",
      "Sinais de toxicidade do SNC (fala arrastada, agitação, zumbido) precedem as convulsões. Se surgirem durante infusão, pare imediatamente.",
      "Em caso de toxicidade grave por anestésico local, o antídoto é a Emulsão Lipídica (Lipid Resuscitation).",
      "Exige monitorização eletrocardiográfica contínua durante uso sistêmico."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ACLS (AHA) e ISMP",
    "fontesClinicas": {
      "indicacao": "ACLS - FV/TV sem pulso",
      "dose": "ACLS 2020",
      "vias": "Bula profissional",
      "diluicao": "Protocolo de parada cardíaca",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Antiarrítmicos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 1.5,
      "observacao": "Dose máxima cumulativa de 3 mg/kg. Na PCR, administrar em bolus rápido. Monitorar ECG e sinais de toxicidade neurológica (convulsões)."
    }
  },
  {
    "id": "nitroglicerina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Nitroglicerina",
    "nomesComerciais": [
      "Tridil",
      "Nitradisc"
    ],
    "indicacaoResumo": "Vasodilatador coronariano e venoso usado no IAM, angina instável e insuficiência cardíaca grave com edema agudo de pulmão.",
    "efeitosAdversosPrincipais": [
      "Cefaleia latejante e intensa (muito comum)",
      "Hipotensão severa e tontura",
      "Taquicardia reflexa",
      "Rubor facial"
    ],
    "doseUsualReferencia": "Infusão EV contínua: Iniciar com 5 a 10 mcg/min, titulando a cada 3 a 5 min em incrementos de 5 mcg/min conforme PA e dor.",
    "viasAdministracao": [
      "EV",
      "SL (Sublingual)"
    ],
    "preparoDiluicao": "EV: Diluir em SG 5% ou SF 0,9%. Frascos geralmente vêm a 50 mg/10 mL (5 mg/mL). Exemplo: 50 mg em 250 mL = 200 mcg/mL.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. É absorvida por plásticos PVC macios. O fabricante recomenda usar equipo próprio (polietileno/sem PVC) ou ajustar a dose conforme resposta se usar equipo comum.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP).",
      "CONTRAINDICADO em pacientes que usaram sildenafila (Viagra) nas últimas 24h ou tadalafila (Cialis) nas últimas 48h (risco de hipotensão refratária e morte).",
      "CONTRAINDICADO no infarto de Ventrículo Direito.",
      "Sempre infundir em BIC. Aferir a PA rigorosamente a cada 5 minutos na titulação inicial.",
      "Manejar a cefaleia do paciente (é sintoma esperado e muitas vezes exige analgésico)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes SBC / AHA e Bula",
    "fontesClinicas": {
      "indicacao": "Diretrizes de SCA (IAMSSST/IAMCSST)",
      "dose": "Protocolos de Dor Torácica",
      "vias": "Bula profissional",
      "diluicao": "Recomendação de equipo não-PVC",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Vasodilatadores EV"
    }
  },
  {
    "id": "nitroprussiato-de-sodio",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Nitroprussiato de sódio",
    "nomesComerciais": [
      "Nipride"
    ],
    "indicacaoResumo": "Vasodilatador arterial e venoso extremamente potente de ação ultra-rápida, usado em emergências hipertensivas e insuficiência cardíaca grave aguda.",
    "efeitosAdversosPrincipais": [
      "Hipotensão profunda imediata",
      "Toxicidade por cianeto/tiocianato (sinais: fraqueza, zumbido, espasmo muscular, confusão e acidose lática - maior risco se uso > 48h ou disfunção renal/hepática)",
      "Náuseas e sudorese"
    ],
    "doseUsualReferencia": "Iniciar com 0,25 a 0,5 mcg/kg/min em infusão contínua, titulando a cada poucos minutos. Dose máxima recomendada: 10 mcg/kg/min (por no máximo 10 min).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Proteger da luz. Reconstituir o frasco e diluir preferencialmente em 250 mL de SG 5% (Ex: 50 mg em 250 mL = 200 mcg/mL).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "O fabricante recomenda DILUIR APENAS EM SG 5%. A solução fica com coloração levemente amarronzada/rosada; descartar se ficar azul ou verde (degradação).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP).",
      "FOTOSSENSÍVEL. Envolver o frasco/bolsa de soro E o equipo com material fotoprotetor (âmbar ou papel alumínio).",
      "Monitorização invasiva da Pressão Arterial (PAI) é fortemente recomendada.",
      "Sempre usar Bomba de Infusão Contínua.",
      "Observar sinais de intoxicação por cianeto (acidose metabólica inexplicada, agitação psicomotora, confusão) em infusões prolongadas."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "ISMP, Bula (Nipride) e Diretrizes de Hipertensão",
    "fontesClinicas": {
      "indicacao": "Diretrizes de Emergência Hipertensiva",
      "dose": "Manuais de UTI",
      "vias": "Bula profissional",
      "diluicao": "Estritamente SG 5% com fotoproteção",
      "compatibilidadeSF09": "Não recomendado pela bula original",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Vasodilatadores EV"
    }
  },
  {
    "id": "sulfato-de-magnesio",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Sulfato de magnésio",
    "nomesComerciais": [
      "Sulfato de Magnésio 10%",
      "Sulfato de Magnésio 50%"
    ],
    "indicacaoResumo": "Anticonvulsivante/Eletrólito usado na eclampsia, torsades de pointes (arritmia), asma grave refratária e hipomagnesemia.",
    "efeitosAdversosPrincipais": [
      "Toxicidade por magnésio: Perda dos reflexos patelares (primeiro sinal)",
      "Depressão e parada respiratória",
      "Hipotensão, rubor e calor (especialmente na infusão rápida)",
      "Parada cardíaca (diástole)"
    ],
    "doseUsualReferencia": "Eclampsia (Esquema Pritchard): Ataque 4g EV + 10g IM. Eclampsia (Esquema Zuspan): Ataque 4g EV e manutenção 1 a 2 g/h EV. Torsades de pointes: 1 a 2 g EV em bolus lento.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "Para infusão EV, deve ser diluído em SG 5% ou SF 0,9%. Atenção extrema à concentração da ampola (10% = 1g/10mL; 50% = 5g/10mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP).",
      "Em paciente obstétrica recebendo magnésio, avaliar a cada hora a \"Tríade de Toxicidade\": 1. Reflexo patelar presente? 2. Frequência respiratória > 16 irpm? 3. Diurese > 25 mL/h?",
      "O ANTÍDOTO em caso de parada respiratória ou toxicidade grave é o GLUCONATO DE CÁLCIO 10%. Deve estar imediatamente disponível.",
      "Infundir o ataque EV de forma lenta (15 a 20 min) para evitar rubor, hipotensão e parada."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes FEBRASGO (Eclampsia) e ACLS",
    "fontesClinicas": {
      "indicacao": "Diretrizes de Eclampsia e ACLS",
      "dose": "Esquema Zuspan/Pritchard",
      "vias": "Manuais obstétricos e emergência",
      "diluicao": "Protocolos padronizados",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Eletrólitos concentrados / Magnésio EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 50,
      "maxDiariaMg": 40000,
      "observacao": "Infundir lentamente. Monitorar reflexos patelares, frequência respiratória e diurese para evitar toxicidade por hipermagnesemia."
    }
  },
  {
    "id": "gluconato-de-calcio",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Gluconato de cálcio",
    "nomesComerciais": [
      "Gluconato de Cálcio 10%"
    ],
    "indicacaoResumo": "Sal de cálcio usado na estabilização da membrana miocárdica durante a hipercalemia grave, antídoto para intoxicação por sulfato de magnésio e bloqueadores de canal de cálcio, e na hipocalcemia.",
    "efeitosAdversosPrincipais": [
      "Necrose tecidual grave e calcificação se extravasar (altamente vesicante)",
      "Arritmias e bradicardia (se infusão muito rápida)",
      "Hipotensão e vasodilatação"
    ],
    "doseUsualReferencia": "Hipercalemia com alterações no ECG ou Toxicidade por Magnésio: 1 ampola (10 mL a 10% = 1g) EV lento em 2 a 5 minutos. Pode ser repetido.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Pode ser feito puro muito lentamente, porém, prefere-se diluir (ex: em 50 a 100 mL de SG 5% ou SF 0,9%) para diminuir a irritabilidade venosa, correndo em 10 a 20 minutos (exceto na parada).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Incompatível com Bicarbonato de Sódio ou Fosfatos na mesma via (precipita).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO.",
      "Sempre garantir bom acesso venoso (preferência para acesso calibroso ou central). O extravasamento causa necrose terrível.",
      "Monitorar o ECG contínuo. A infusão rápida pode causar arritmias, hipotensão ou parada.",
      "Lave o acesso abundantemente com SF 0,9% antes e depois para evitar precipitação com outros fármacos.",
      "NUNCA administrar via IM ou SC (necrose local)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Hipercalemia e ACLS",
    "fontesClinicas": {
      "indicacao": "Estabilização cardíaca na hipercalemia",
      "dose": "Protocolos de emergência médica",
      "vias": "Exclusivamente EV",
      "diluicao": "Diluição recomendada para proteção venosa",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Vesicante / Risco arritmogênico"
    },
    "faixaDoseSegura": {
      "minMgKg": 50,
      "maxMgKg": 100,
      "maxDiariaMg": 15000,
      "observacao": "Infundir lentamente (2-5 min). Risco de parada cardíaca se rápido. Monitorar ECG e sítio de infusão (risco de necrose por extravasamento)."
    }
  },
  {
    "id": "cisatracurio",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Cisatracúrio",
    "nomesComerciais": [
      "Nimbium"
    ],
    "indicacaoResumo": "Bloqueador neuromuscular não-despolarizante usado para facilitar a intubação endotraqueal, fornecer relaxamento muscular em cirurgias e facilitar a ventilação mecânica na UTI.",
    "efeitosAdversosPrincipais": [
      "Paralisia respiratória prolongada (se a sedação ou ventilação mecânica falhar)",
      "Bradicardia (raro, pois não tem efeito vagolítico)",
      "Hipotensão (raro, pouca ou nenhuma liberação de histamina)"
    ],
    "doseUsualReferencia": "Intubação: 0,15 mg/kg EV. Manutenção UTI (Infusão contínua): 1 a 3 mcg/kg/min.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Bolus: Pode ser feito puro. Infusão: Diluir em SG 5% ou SF 0,9% (ex: 20 mg em 100 mL = 0,2 mg/mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A degradação ocorre por via de Hofmann (independe do fígado e rins), logo é o bloqueador de escolha em pacientes com falência hepática/renal.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). Nunca administrar sem que o paciente esteja adequadamente SEDADO e recebendo ANALGESIA (o curare paralisa, mas não tira a dor nem a consciência!).",
      "O paciente deve estar obrigatoriamente sob ventilação mecânica e monitorização invasiva contínua.",
      "Sempre ter equipamento para intubação e ventilação manual à beira-leito.",
      "Verificar o grau de bloqueio neuromuscular utilizando o Train-of-Four (TOF) se disponível na unidade."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional e Manuais de UTI",
    "fontesClinicas": {
      "indicacao": "Diretrizes de Sedação e Analgesia em UTI",
      "dose": "Protocolos de UTI",
      "vias": "Bula",
      "diluicao": "Manuais farmacêuticos",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Bloqueadores Neuromusculares"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.15,
      "maxMgKg": 0.2,
      "observacao": "Medicamento de alta vigilância. Requer ventilação mecânica e sedação adequada. Dose de manutenção em infusão contínua: 1 a 3 mcg/kg/min."
    }
  },
  {
    "id": "dexmedetomidina",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Dexmedetomidina",
    "nomesComerciais": [
      "Precedex"
    ],
    "indicacaoResumo": "Agonista alfa-2 adrenérgico com propriedades sedativas, analgésicas e ansiolíticas. Ideal para sedação leve a moderada onde o paciente pode ser facilmente despertado (sedação cooperativa) e para evitar delirium.",
    "efeitosAdversosPrincipais": [
      "Bradicardia significativa (muito comum)",
      "Hipotensão profunda",
      "Boca seca",
      "Agitação paradoxal (raro)"
    ],
    "doseUsualReferencia": "Dose de ataque (opcional e evitada em muitos protocolos para reduzir hipotensão): 1 mcg/kg em 10 min. Manutenção: 0,2 a 1,5 mcg/kg/hora em infusão contínua.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Deve ser diluída. Frasco-ampola (200 mcg/2 mL). Exemplo comum: 200 mcg em 48 mL de SF 0,9% (Concentração de 4 mcg/mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "Não causa depressão respiratória significativa (pode ser usado em pacientes extubados ou em desmame ventilatório).",
      "Monitorar continuamente a FC e a PA. A bradicardia pode ser severa ao ponto de exigir suspensão do fármaco ou uso de atropina.",
      "Sempre usar Bomba de Infusão Contínua (BIC).",
      "Pode causar uma hipotensão inicial severa se o ataque for infundido muito rapidamente."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes PADIS e Bula",
    "fontesClinicas": {
      "indicacao": "Diretrizes PADIS (Sedação na UTI)",
      "dose": "Manuais de Medicina Intensiva",
      "vias": "EV exclusivo",
      "diluicao": "Protocolos de UTI",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Agentes Sedativos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.0002,
      "maxMgKg": 0.0015,
      "observacao": "Doses em mcg/kg/h. Manutenção: 0,2 a 1,5 mcg/kg/h (0,0002 a 0,0015 mg/kg/h). Monitorar bradicardia e hipotensão. Evitar bolus rápido."
    }
  },
  {
    "id": "remifentanil",
    "grupo": "Sedação, anestesia e UTI",
    "nomeFarmaco": "Remifentanil",
    "nomesComerciais": [
      "Ultiva"
    ],
    "indicacaoResumo": "Analgésico opioide de ação ultra-curta e metabolismo extremamente rápido. Usado para analgesia e sedação profunda em anestesia geral e em pacientes intubados na UTI (despertar ultra-rápido).",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória grave (apneia ocorre rapidamente)",
      "Hipotensão arterial e bradicardia",
      "Rigidez muscular (tórax lenhoso) - ocorre principalmente em bolus rápidos",
      "Hiperalgesia pós-operatória (dor intensa ao cessar a infusão se não houver analgesia de transição)"
    ],
    "doseUsualReferencia": "UTI (Analgesia baseada em infusão): 0,1 a 0,15 mcg/kg/min (titulando conforme dor). Em anestesia, doses chegam a 1 mcg/kg/min.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Diluir em SF 0,9% ou SG 5%. Concentrações comuns: 50 mcg/mL para adultos (Ex: pó liofilizado de 2 mg diluído para total de 40 mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%, SG 5%. Seu metabolismo é mediado por esterases plasmáticas inespecíficas, não dependendo de função renal ou hepática.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO e CONTROLADO.",
      "O efeito passa em poucos minutos após o desligamento da bomba (3-5 min). NUNCA desligar a bomba sem garantir que o paciente já recebeu outro analgésico de longa duração.",
      "NUNCA realizar bolus rápido devido ao altíssimo risco de rigidez torácica (\"tórax em barril\"), que impede a ventilação.",
      "Monitorização respiratória, cardíaca e oximetria contínuas são obrigatórias."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional e Manuais de Anestesiologia",
    "fontesClinicas": {
      "indicacao": "Anestesia Geral / Sedação Analgesia em UTI",
      "dose": "Bula (Ultiva)",
      "vias": "Exclusivamente EV contínuo",
      "diluicao": "Protocolos de Anestesia",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Opioides EV contínuos"
    }
  },
  {
    "id": "diazepam",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Diazepam",
    "nomesComerciais": [
      "Valium",
      "Compaz"
    ],
    "indicacaoResumo": "Benzodiazepínico de longa duração usado para estado de mal epiléptico (crises convulsivas), ansiedade, espasmo muscular, síndrome de abstinência alcoólica e sedação.",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória e apneia (se uso EV rápido)",
      "Sonolência prolongada, letargia e confusão mental",
      "Hipotensão",
      "Flebite (veias dolorosas devido ao propilenoglicol no solvente)"
    ],
    "doseUsualReferencia": "Estado de Mal Epiléptico (Adultos): 5 a 10 mg EV lento (1 a 2 mg/min), repetindo se necessário a cada 5-10 min (máx 30 mg).",
    "viasAdministracao": [
      "EV",
      "IM",
      "VO",
      "Retal"
    ],
    "preparoDiluicao": "Na via EV, DEVE SER APLICADO PURO na veia de maior calibre possível. A taxa máxima não deve exceder 5 mg/minuto em adultos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "NÃO DILUIR PARA USO ENDOVENOSO EM BOLUS. O fármaco cristaliza/precipita com quase todos os fluidos, inclusive SF 0,9%. A absorção IM é errática e dolorosa (evitar se possível).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO CONTROLADO (Portaria 344/98 - Receita Azul).",
      "A injeção EV deve ser muito lenta, administrada diretamente no injetor lateral do equipo (com o soro correndo rapidamente para carregar o fármaco) ou na veia direta.",
      "Sempre ter suporte de via aérea e balão-máscara (Ambu) disponíveis, pois a depressão respiratória pode ser imediata.",
      "Risco altíssimo de queda em idosos devido à sedação e meia-vida extremamente longa (até dias com os metabólitos ativos)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Manejo de Crise Convulsiva e Bula",
    "fontesClinicas": {
      "indicacao": "Manejo de crise epiléptica",
      "dose": "Guidelines de Neurologia",
      "vias": "Bula profissional",
      "diluicao": "Risco de precipitação (não diluir)",
      "compatibilidadeSF09": "Precipita. Incompatível na seringa/bolsa.",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Uso restrito em emergência devido depressão respiratória"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.2,
      "maxMgKg": 0.5,
      "maxDiariaMg": 40,
      "observacao": "Administrar EV lentamente (máx 5mg/min em adultos) para evitar parada respiratória e hipotensão. Monitorar saturação de O2."
    }
  },
  {
    "id": "fenitoina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Fenitoína",
    "nomesComerciais": [
      "Hidantal",
      "Fenital"
    ],
    "indicacaoResumo": "Anticonvulsivante/Antiepiléptico amplamente usado para tratamento de crises convulsivas tônico-clônicas parciais e generalizadas, e prevenção de crises pós-trauma craniano/neurocirurgia.",
    "efeitosAdversosPrincipais": [
      "Arritmias cardíacas severas e bradicardia (se infundido rápido)",
      "Hipotensão profunda",
      "Síndrome da Luva Roxa (necrose severa se houver extravasamento periférico)",
      "Hiperplasia gengival, hirsutismo e nistagmo (uso crônico)"
    ],
    "doseUsualReferencia": "Ataque em Estado de Mal Epiléptico: 15 a 20 mg/kg EV. A velocidade MÁXIMA de infusão nunca deve ultrapassar 50 mg/minuto no adulto.",
    "viasAdministracao": [
      "EV",
      "VO"
    ],
    "preparoDiluicao": "Deve ser DILUÍDA EXCLUSIVAMENTE em SF 0,9% (concentração de 5 a 10 mg/mL). Não colocar na geladeira. Diluir preferencialmente em frascos de vidro, mas uso em bolsas PVC por tempo curto é aceitável na emergência.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "EXTREMAMENTE INCOMPATÍVEL com Soro Glicosado (precipita e forma cristais na hora). Diluir APENAS com SF 0,9%.",
    "cuidadosRapidosEnfermagem": [
      "Lavar bem o acesso venoso com SF 0,9% antes e depois da infusão.",
      "Sempre usar acesso venoso calibroso (risco de Síndrome da Luva Roxa / necrose severa). Nunca fazer via IM (necrosante).",
      "Monitorar obrigatoriamente FC, PA e ECG contínuo durante o ataque EV (risco de colapso cardiovascular e PCR).",
      "A infusão deve utilizar filtro em linha de 0,22 micra, quando possível, para reter microcristais."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes Neurologia e ISMP",
    "fontesClinicas": {
      "indicacao": "Tratamento de Estado de Mal Epiléptico",
      "dose": "Guidelines de Neurologia e UTI",
      "vias": "Bula profissional (Restrição IM)",
      "diluicao": "Restrito ao Cloreto de Sódio 0,9%",
      "compatibilidadeSF09": "Totalmente compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Antiarrítmicos/Anticonvulsivantes EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 20,
      "maxDiariaMg": 600,
      "observacao": "Infundir EV a no máx 50mg/min (adultos) ou 1-3mg/kg/min (pediatria). Diluir apenas em SF 0,9%. Risco de hipotensão e arritmias graves."
    }
  },
  {
    "id": "fenobarbital",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Fenobarbital",
    "nomesComerciais": [
      "Gardenal",
      "Fenocris"
    ],
    "indicacaoResumo": "Barbitúrico de longa ação usado como antiepiléptico (especialmente crises neonatais e infantis) e no estado de mal epiléptico refratário a benzodiazepínicos/fenitoína.",
    "efeitosAdversosPrincipais": [
      "Depressão do Sistema Nervoso Central (sedação profunda e prolongada)",
      "Depressão respiratória severa",
      "Hipotensão (em doses de ataque EV)",
      "Agitação paradoxal e hiperatividade (em crianças e idosos)"
    ],
    "doseUsualReferencia": "Estado de Mal Epiléptico: 15 a 20 mg/kg EV lento (velocidade máxima 50 a 100 mg/minuto no adulto).",
    "viasAdministracao": [
      "EV",
      "IM",
      "VO"
    ],
    "preparoDiluicao": "EV: Pode ser feito puro na veia ou diluído em 10 a 50 mL de SF 0,9% para controle rigoroso da taxa de infusão.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e Água para Injeção. O pH do fármaco é muito alcalino (pH 9 a 10,5).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO CONTROLADO.",
      "Sempre ter suporte avançado de via aérea disponível. Pacientes recebendo ataque frequentemente evoluem para intubação endotraqueal.",
      "Risco de necrose no tecido por extravasamento (altamente alcalino). Usar preferencialmente acesso calibroso.",
      "Ao aplicar IM, injetar profundamente em grandes massas musculares para evitar dor e irritação do tecido."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Clivo - revisão inicial",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes Pediátricas e de Neurologia",
    "fontesClinicas": {
      "indicacao": "Controle de convulsões refratárias / Neonatologia",
      "dose": "Protocolos Avançados de Vida e Neurologia",
      "vias": "Bula profissional",
      "diluicao": "Compatibilidade com cloreto de sódio",
      "compatibilidadeSF09": "Compatível",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "ISMP - Depressores do SNC / Barbitúricos EV"
    },
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 20,
      "maxDiariaMg": 1000,
      "observacao": "Ataque: 15-20mg/kg. Infundir lentamente (máx 50mg/min em adultos; 1mg/kg/min em crianças) para evitar hipotensão e depressão respiratória."
    }
  },
  {
    "id": "amoxicilina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Amoxicilina",
    "nomesComerciais": [
      "Amoxil",
      "Novocilin",
      "Velamox"
    ],
    "indicacaoResumo": "Antibiótico penicilínico para infecções de vias aéreas, urinárias, pele e tecidos moles sensíveis.",
    "efeitosAdversosPrincipais": [
      "Diarreia",
      "Náuseas",
      "Epigastralgia",
      "Erupção cutânea / Rash",
      "Prurido"
    ],
    "doseUsualReferencia": "Adultos: 250 mg a 500 mg a cada 8 horas, ou 500 mg a 875 mg a cada 12 horas VO. Crianças: 20 a 50 mg/kg/dia dividido em 3 doses (máx. 90 mg/kg/dia).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "VO (Suspensão): Adicionar água filtrada até a marca indicada no frasco, agitando vigorosamente até homogeneizar completa reconstituição. Conservar em geladeira ou temp. ambiente conforme bula.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (apresentação exclusivamente oral - comprimidos, cápsulas ou suspensão).",
    "cuidadosRapidosEnfermagem": [
      "Agitar vigorosamente o frasco da suspensão antes de cada administração.",
      "Orientar o paciente/responsável sobre o cumprimento rigoroso dos horários e do tempo total prescrito.",
      "Pode ser tomado com ou sem alimentos; se houver desconforto gástrico, administrar junto com as refeições.",
      "Monitorar sinais de hipersensibilidade (urticária, broncoespasmo, anafilaxia)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional de referência e Rename",
    "fontesClinicas": {
      "indicacao": "Bula profissional do Amoxil (amoxicilina)",
      "dose": "Guia do Ministério da Saúde / Rename",
      "vias": "Bula do fabricante",
      "diluicao": "Instruções de reconstituição do fabricante"
    },
    "faixaDoseSegura": {
      "minMgKg": 6.67,
      "maxMgKg": 45,
      "maxDiariaMg": 3000,
      "observacao": "Dose máx. diária de 3g para adultos. Em pediatria, doses de até 90mg/kg/dia para otite média aguda. Ajustar em insuficiência renal grave."
    }
  },
  {
    "id": "amoxicilina-clavulanato",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Amoxicilina + clavulanato",
    "nomesComerciais": [
      "Clavulin",
      "Sigma-Clav",
      "Novamox"
    ],
    "indicacaoResumo": "Associação de penicilina com inibidor de beta-lactamase para infecções respiratórias, urinárias, de pele, mordidas de animais e sinusites.",
    "efeitosAdversosPrincipais": [
      "Diarreia intensa",
      "Candidíase mucocutânea",
      "Náuseas e vômitos",
      "Hepatotoxicidade (icterícia colestática)",
      "Urticária"
    ],
    "doseUsualReferencia": "VO: 500/125 mg a cada 8h ou 875/125 mg a cada 12h. Crianças: 25 a 45 mg/kg/dia (baseado na amoxicilina). EV: 1 g/200 mg a cada 8h por infusão lenta.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Reconstituir suspensão com água até a marca. EV: Diluir o frasco-ampola em 20 mL de Água para Injeção (estável por 20 min). Recomenda-se diluir em 50 a 100 mL de SF 0,9% (infundir em 30-40 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Estabilidade EV crítica: Usar apenas SF 0,9% para infusão. Não diluir em Soro Glicosado (incompatibilidade química e perda rápida de potência).",
    "cuidadosRapidosEnfermagem": [
      "Administrar VO preferencialmente no início da refeição para minimizar efeitos adversos gastrointestinais.",
      "Suspensão oral reconstituída deve ser obrigatoriamente conservada sob refrigeração (2°C a 8°C) por no máximo 7 a 10 dias.",
      "Na administração EV, a infusão deve durar de 30 a 40 minutos. Nunca fazer em bolus direto pelo risco de tromboflebite e toxicidade.",
      "Monitorar rigorosamente o número de evacuações diárias (risco de colite pseudomembranosa)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional do Clavulin EV/VO e Diretrizes de Antibioticoterapia",
    "fontesClinicas": {
      "indicacao": "Bula Clavulin (SmithKline Beecham)",
      "dose": "Rename / Guia de antimicrobianos",
      "vias": "Bula profissional",
      "diluicao": "Bula profissional (Estabilidade em SF 0.9%)"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 45,
      "maxDiariaMg": 4000,
      "observacao": "Pediatria: 25-45 mg/kg/dia dividido em 3 doses. Adultos: 500/125mg 8/8h ou 875/125mg 12/12h. Máx 4g/dia."
    }
  },
  {
    "id": "cefalexina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefalexina",
    "nomesComerciais": [
      "Keflex",
      "Cefalexin",
      "Cefa-Cura"
    ],
    "indicacaoResumo": "Cefalosporina de 1ª geração para infecções de pele (celulite, erisipela), vias respiratórias e infecções urinárias não complicadas.",
    "efeitosAdversosPrincipais": [
      "Dispepsia",
      "Náuseas",
      "Diarreia leve",
      "Erupção cutânea",
      "Prurido anal/genital"
    ],
    "doseUsualReferencia": "Adultos: 250 mg a 500 mg a cada 6 horas VO. Crianças: 25 a 50 mg/kg/dia divididos em 4 tomadas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "VO: Reconstituir o pó de suspensão com água potável fria até a linha de marcação. Agitar bem.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (apresentação exclusivamente oral - comprimidos, drágeas ou suspensão).",
    "cuidadosRapidosEnfermagem": [
      "Agitar a suspensão antes de cada uso. Conservar sob refrigeração ou temperatura ambiente conforme marca do laboratório.",
      "Avaliar histórico de alergia a cefalosporinas e risco de reação cruzada com penicilinas (cerca de 5-10% dos pacientes alérgicos a penicilina podem reagir à cefalosporina).",
      "Pode ser tomado com as refeições para reduzir náuseas e dor gástrica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula de referência Keflex e ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula Keflex (Eli Lilly)",
      "dose": "Rename",
      "vias": "Bula do produto",
      "diluicao": "Guia do fabricante para reconstituição oral"
    },
    "faixaDoseSegura": {
      "minMgKg": 12.5,
      "maxMgKg": 25,
      "maxDiariaMg": 4000,
      "observacao": "A dose pediátrica é calculada por peso (25-50 mg/kg/dia divididos em 4 doses). Dose máxima diária de 4g."
    }
  },
  {
    "id": "cefazolina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefazolina",
    "nomesComerciais": [
      "Kefazol",
      "Cefazolina Sódica"
    ],
    "indicacaoResumo": "Cefalosporina de 1ª geração amplamente utilizada para profilaxia cirúrgica e infecções bacterianas graves de pele e osso.",
    "efeitosAdversosPrincipais": [
      "Dor no local da injeção IM",
      "Tromboflebite EV",
      "Diarreia",
      "Elevação de transaminases",
      "Reação de hipersensibilidade"
    ],
    "doseUsualReferencia": "Adultos (Profilaxia Cirúrgica): 1 a 2 g EV administrados 30 a 60 minutos antes da incisão cirúrgica. Terapêutico: 500 mg a 1 g a cada 6/6h ou 8/8h.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Diluir 1g com 2 a 3 mL de Água para Injeção ou Lidocaína 1% (sem vasoconritor) para diminuir a dor. EV Direto: Diluir 1g com 10 mL de Água para Injeção e infundir em 3 a 5 min. Infusão EV: Diluir em 50 a 100 mL de SF 0,9% ou SG 5% (infundir em 30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e SG 5%. Estabilidade em temperatura ambiente por até 24h após reconstituição.",
    "cuidadosRapidosEnfermagem": [
      "Em profilaxia cirúrgica, garanta que a dose EV seja infundida totalmente antes da incisão na pele para garantir níveis teciduais adequados.",
      "Para injeção IM, aplicar profundamente em grande massa muscular (glúteo). A dor é frequente e intensa.",
      "Inspecionar periodicamente o acesso venoso periférico devido ao potencial de flebite.",
      "Monitorar rigorosamente reações alérgicas imediatas (broncoespasmo, hipotensão)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula de referência Kefazol e Consensos de Profilaxia Cirúrgica",
    "fontesClinicas": {
      "indicacao": "Bula Kefazol (ABL)",
      "dose": "Consensos da Sociedade Brasileira de Infectologia e ASHP Guidelines",
      "vias": "Bula profissional",
      "diluicao": "Guia de Preparo de Injetáveis de Enfermagem"
    },
    "faixaDoseSegura": {
      "minMgKg": 8.3,
      "maxMgKg": 33.3,
      "maxDiariaMg": 6000,
      "observacao": "Dose máx diária de 6g (até 12g em infecções graves). Diluir em SF 0,9% ou SG 5% e infundir em 30 min. Ajustar dose na insuficiência renal."
    }
  },
  {
    "id": "cefepima",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefepima",
    "nomesComerciais": [
      "Maxicef",
      "Cefepima Sódica"
    ],
    "indicacaoResumo": "Cefalosporina de 4ª geração indicada para infecções graves como sepse, pneumonia nosocomial, meningite e neutropenia febril.",
    "efeitosAdversosPrincipais": [
      "Neurotoxicidade (encefalopatia, convulsões, mioclonias)",
      "Flebitis e dor local",
      "Diarreia",
      "Positividade no teste de Coombs direto",
      "Eosinofilia"
    ],
    "doseUsualReferencia": "Adultos: 1 a 2 g EV a cada 8 ou 12 horas, dependendo da gravidade e função renal. Crianças: 50 mg/kg a cada 8 ou 12h (máximo de 2 g por dose).",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Diluir 1g em 2,4 mL de Água para Injeção ou Lidocaína 1%. EV Direto: Diluir 1g ou 2g em 10 mL de Água para Injeção e administrar lentamente em 3-5 minutos. Infusão EV: Diluir em 50 a 100 mL de SF 0,9% ou SG 5% (infundir em 30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A cor da solução reconstituída pode escurecer levemente (amarelo-âmbar), o que não altera a potência.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Cefepima pode causar neurotoxicidade grave (incluindo estado de mal não convulsivo), especialmente em idosos e nefropatas quando a dose não é ajustada para a depuração de creatinina.",
      "Avaliar estado neurológico (nível de consciência, tremores, confusão) antes e durante o tratamento.",
      "Infundir preferencialmente por infusão venosa intermitente em 30 minutos para melhor tolerância da veia.",
      "Ajustar dose rigorosamente em pacientes com insuficiência renal."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, Bula profissional Maxicef e Alertas ANVISA de Neurotoxicidade",
    "fontesClinicas": {
      "indicacao": "Bula Maxicef (Bristol-Myers Squibb)",
      "dose": "DailyMed/NIH - Cefepime injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Information",
      "altoRisco": "Alerta de Farmacovigilância ANVISA sobre Encefalopatia por Cefepima"
    },
    "faixaDoseSegura": {
      "minMgKg": 50,
      "maxMgKg": 50,
      "maxDiariaMg": 6000,
      "observacao": "Dose máxima de 2g/dose e 6g/dia. Ajustar dose na insuficiência renal. Infundir EV em 30 min. Risco de neurotoxicidade."
    }
  },
  {
    "id": "cefuroxima",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefuroxima",
    "nomesComerciais": [
      "Zinnat",
      "Zinacef"
    ],
    "indicacaoResumo": "Cefalosporina de 2ª geração para pneumonia comunitária, sinusite, otite e profilaxia cirúrgica.",
    "efeitosAdversosPrincipais": [
      "Dor no local IM",
      "Cefaleia e tontura (VO)",
      "Diarreia",
      "Elevação reversível de transaminases",
      "Eosinofilia"
    ],
    "doseUsualReferencia": "VO: 250 mg a 500 mg a cada 12 horas. EV/IM: 750 mg a 1,5 g a cada 8 horas.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Administrar comprimido inteiro (não mastigar, gosto amargo persistente) após refeição. IM: Reconstituir 750 mg com 3 mL de Água para Injeção. EV: Reconstituir 750 mg com 8 mL (ou 1,5g com 16 mL) de Água para Injeção. Diluir adicionalmente em 50 a 100 mL de SF 0,9% ou SG 5% (infundir em 30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Estabilidade de 24h sob refrigeração ou 5h em temperatura ambiente.",
    "cuidadosRapidosEnfermagem": [
      "Zinnat comprimidos deve ser tomado logo após as refeições para garantir absorção oral ótima.",
      "A suspensão oral deve ser guardada na geladeira (2°C a 8°C) e agitada antes do uso.",
      "Para aplicação IM profunda, injetar lentamente devido à viscosidade da suspensão reconstituída.",
      "Monitorar sinais inflamatórios na via EV (flebites)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Zinacef/Zinnat e ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula Zinnat / Zinacef (GlaxoSmithKline)",
      "dose": "Bula profissional",
      "vias": "Bula profissional",
      "diluicao": "Guia de injetáveis hospitalares"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 50,
      "maxDiariaMg": 6000,
      "observacao": "Ajustar dose na insuficiência renal. Dose máx oral: 1g/dia; EV: 6g/dia. Administrar EV lentamente (3-5 min) ou infusão (20-30 min)."
    }
  },
  {
    "id": "cefotaxima",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Cefotaxima",
    "nomesComerciais": [
      "Claforan",
      "Cefotaxima Sódica"
    ],
    "indicacaoResumo": "Cefalosporina de 3ª geração para sepse, infecções respiratórias baixas, gonorreia e infecções intra-abdominais.",
    "efeitosAdversosPrincipais": [
      "Diarreia e colite",
      "Dor e induração IM",
      "Tromboflebite EV",
      "Reações alérgicas (rash, prurido)",
      "Eosinofilia transitória"
    ],
    "doseUsualReferencia": "Adultos: 1 g a 2 g a cada 8 ou 12 horas EV. Crianças: 50 a 180 mg/kg/dia divididos em 3 a 4 tomadas.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Diluir 1g em 4 mL de Água para Injeção ou Lidocaína 1%. EV Direto: Diluir 1g em 10 mL de Água para Injeção e administrar lentamente em 3-5 min. Infusão EV: Diluir em 50 a 100 mL de SF 0,9% ou SG 5% e infundir em 20-30 min.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Não misturar com bicarbonato de sódio na mesma linha.",
    "cuidadosRapidosEnfermagem": [
      "Infundir EV lentamente em caso de bolus para reduzir desconforto/irritação local.",
      "Avaliar histórico de hipersensibilidade cruzada com penicilinas.",
      "Inspecionar o sítio de punção venosa periférica a cada plantão.",
      "O pó e a solução reconstituída podem sofrer escurecimento natural que não inviabiliza o uso."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Claforan (Sanofi) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Claforan",
      "dose": "DailyMed/NIH - Cefotaxime sodium",
      "vias": "Bula profissional",
      "diluicao": "Guia ASHP"
    },
    "faixaDoseSegura": {
      "minMgKg": 12.5,
      "maxMgKg": 60,
      "maxDiariaMg": 12000,
      "observacao": "Dose pediátrica: 50-180mg/kg/dia divididos em 3-4 tomadas. Dose máxima diária de 12g em infecções graves. Ajustar dose em insuficiência renal."
    }
  },
  {
    "id": "claritromicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Claritromicina",
    "nomesComerciais": [
      "Klaricid",
      "Claritromicina"
    ],
    "indicacaoResumo": "Macrolídeo indicado para amigdalite, sinusite, pneumonia comunitária, infecções de pele e erradicação do H. pylori.",
    "efeitosAdversosPrincipais": [
      "Disgeusia (gosto metálico)",
      "Náuseas e vômitos",
      "Cefaleia",
      "Prolongamento do intervalo QT",
      "Diarréia"
    ],
    "doseUsualReferencia": "VO: 250 mg a 500 mg a cada 12 horas. EV: 500 mg a cada 12 horas.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Comprimir/suspensão tomado com ou sem alimentos. EV: Reconstituir 500 mg em 10 mL de Água para Injeção. DILUIR obrigatoriamente a solução reconstituída em 250 mL de SF 0,9% ou SG 5% (nunca fazer concentrado!). Infundir em 60 min.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A infusão de claritromicina não diluída adequadamente pode causar dor e flebite química severa.",
    "cuidadosRapidosEnfermagem": [
      "NUNCA administrar EV em bolus direto. Administrar estritamente via bomba de infusão em 60 minutos.",
      "O paciente frequentemente relata gosto metálico na boca durante o tratamento (VO ou EV) - orientar que é um efeito comum.",
      "Monitorar ECG em pacientes com risco de prolongamento do intervalo QT ou arritmias.",
      "Verificar interações medicamentosas: Claritromicina é forte inibidora de CYP3A4, aumentando níveis de anticoagulantes, estatinas e anticonvulsivantes."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Klaricid (Abbott) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Klaricid VO/EV",
      "dose": "DailyMed/NIH - Clarithromycin",
      "vias": "Bula do produto",
      "diluicao": "Diretrizes de Diluição de Injetáveis do fabricante"
    },
    "faixaDoseSegura": {
      "minMgKg": 7.5,
      "maxMgKg": 15,
      "maxDiariaMg": 1000,
      "observacao": "Dose pediátrica usual: 7,5 mg/kg a cada 12h. Dose máxima diária de 1g. Ajustar dose em pacientes com insuficiência renal grave (ClCr < 30 mL/min)."
    }
  },
  {
    "id": "eritromicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Eritromicina",
    "nomesComerciais": [
      "Erythrocin",
      "Ilosone",
      "Pantomicina"
    ],
    "indicacaoResumo": "Macrolídeo para infecções respiratórias, de pele e tecidos moles, difteria e coqueluche, ou como procinético gastrointestinal.",
    "efeitosAdversosPrincipais": [
      "Cólicas abdominais intensas",
      "Diarreia e vômitos",
      "Hepatotoxicidade colestática",
      "Prolongamento do intervalo QT",
      "Flebite severa (EV)"
    ],
    "doseUsualReferencia": "VO: 250 mg a 500 mg a cada 6 horas (ou 500 mg a 1g a cada 12 horas). Crianças: 30 a 50 mg/kg/dia divididos.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar de estômago vazio ou com alimentos se houver cólicas gástricas importantes. EV: Reconstituir 500 mg ou 1 g em 10 a 20 mL de Água para Injeção (não usar soro para reconstituição). DILUIR adicionalmente em 250 a 500 mL de SF 0,9% (concentração ideal de 1 a 5 mg/mL). Infundir lentamente em 60 a 120 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e Ringer Lactato. A estabilidade em SG 5% é menor devido ao pH ácido que destrói o fármaco.",
    "cuidadosRapidosEnfermagem": [
      "Infundir EV estritamente em bomba de infusão, muito lentamente (60 a 120 minutos). A infusão rápida provoca dor intensa na veia, flebite química e arritmias.",
      "Monitorar efeitos gastrointestinais (eritromicina é um potente agonista de receptores de motilina, induzindo hipermotilidade e cólicas).",
      "Atentar para risco aumentado de ototoxicidade transitória (perda auditiva reversível) em doses elevadas e pacientes com disfunção renal/hepática.",
      "Controlar a frequência cardíaca (risco de arritmia Torsades de Pointes)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Ilosone e ASHP Injectable Drug Information",
    "fontesClinicas": {
      "indicacao": "Bula Ilosone (Abbott)",
      "dose": "Rename",
      "vias": "Bula profissional",
      "diluicao": "ASHP Guide to Injectable Drugs"
    },
    "faixaDoseSegura": {
      "minMgKg": 7.5,
      "maxMgKg": 12.5,
      "maxDiariaMg": 4000,
      "observacao": "Dose pediátrica: 30-50mg/kg/dia divididos a cada 6h. Dose adulto: até 4g/dia. Monitorar função hepática e risco de prolongamento do intervalo QT."
    }
  },
  {
    "id": "ciprofloxacino",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Ciprofloxacino",
    "nomesComerciais": [
      "Cipro",
      "Proflox",
      "Ciprocilin"
    ],
    "indicacaoResumo": "Quinolona de amplo espectro indicada para infecções urinárias graves, pneumonias, infecções intra-abdominais e osteomielites.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Tendinite e ruptura de tendão",
      "Prolongamento do intervalo QT",
      "Fotossensibilidade",
      "Hipotensão (se infundido rápido)"
    ],
    "doseUsualReferencia": "VO: 250 mg a 750 mg a cada 12 horas. EV: 200 mg a 400 mg a cada 8 ou 12 horas por infusão lenta.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Engolir comprimido inteiro. Não ingerir com leite, derivados ou antiácidos. EV: Apresentação injetável costuma vir pronta em bolsa de 100 mL (200 mg) ou 200 mL (400 mg). Infundir em 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Bolsas prontas para uso. Se necessário diluir a ampola concentrada, utilizar SF 0,9% ou SG 5%. Proteger da luz solar direta durante armazenamento.",
    "cuidadosRapidosEnfermagem": [
      "NUNCA administrar EV em bolus direto. Infundir rigorosamente em bomba de infusão em no mínimo 60 minutos (risco de hipotensão profunda aguda).",
      "Orientar o paciente a suspender o medicamento e avisar imediatamente o médico caso sinta dor ou inflamação em tendões (risco de ruptura de tendão de Aquiles - alerta clássico do FDA).",
      "Evitar a administração conjunta VO com alimentos ricos em cálcio, antiácidos, ferro ou zinco (reduz drasticamente a absorção).",
      "Monitorar a função renal e o nível de eletrólitos (risco de QT longo)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, Alertas FDA Quinolonas e Bula Cipro (Bayer)",
    "fontesClinicas": {
      "indicacao": "Bula Cipro",
      "dose": "DailyMed/NIH - Ciprofloxacin injection",
      "vias": "Bula profissional",
      "diluicao": "Guia do Fabricante / ASHP",
      "altoRisco": "FDA Black Box Warning - Tendinopatia por Quinolonas"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 30,
      "maxDiariaMg": 1500,
      "observacao": "Dose máxima diária de 1500mg (VO) ou 1200mg (EV). Infundir EV lentamente (60 min) para evitar reações locais. Ajustar dose em insuficiência renal."
    }
  },
  {
    "id": "levofloxacino",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Levofloxacino",
    "nomesComerciais": [
      "Tavanic",
      "Levaquin",
      "Tamiram"
    ],
    "indicacaoResumo": "Quinolona respiratória indicada para pneumonia comunitária e nosocomial, sinusite aguda, infecções urinárias complicadas e de pele.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Tendinite e ruptura de tendão",
      "Prolongamento do intervalo QT",
      "Insônia e cefaleia",
      "Neuropatia periférica"
    ],
    "doseUsualReferencia": "Adultos: 500 mg a 750 mg uma vez ao dia (a cada 24 horas) VO ou EV.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar 1h antes ou 2h depois de derivados de metal (antiácidos, ferro). EV: Geralmente fornecido pronto para infusão em bolsas de 100 mL (500 mg) ou 150 mL (750 mg). Infundir 500 mg em 60 min, ou 750 mg em 90 min.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A infusão rápida pode causar hipotensão pronunciada e tontura grave.",
    "cuidadosRapidosEnfermagem": [
      "Respeitar rigidamente o tempo de infusão EV de 60 a 90 minutos em bomba. Nunca infundir rápido.",
      "Monitorar episódios de dor de tendão ou parestesias nos membros (suspender a droga e notificar o médico se ocorrerem).",
      "Monitorar glicemia capilar em diabéticos (quinolonas podem causar oscilações severas de glicemia - hipo ou hiperglicemia).",
      "Manter o paciente bem hidratado para evitar a formação de cristais na urina."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "DailyMed/NIH, Alertas FDA e Bula Tavanic (Sanofi)",
    "fontesClinicas": {
      "indicacao": "Bula Tavanic",
      "dose": "DailyMed/NIH - Levofloxacin injection",
      "vias": "Bula profissional",
      "diluicao": "Instruções de estabilidade e infusão do fabricante"
    },
    "faixaDoseSegura": {
      "minMgKg": 8,
      "maxMgKg": 16,
      "maxDiariaMg": 750,
      "observacao": "Ajustar dose em insuficiência renal (ClCr < 50 mL/min). Infundir EV lentamente (60-90 min) para evitar hipotensão."
    }
  },
  {
    "id": "moxifloxacino",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Moxifloxacino",
    "nomesComerciais": [
      "Avalox",
      "Moxifloxacino"
    ],
    "indicacaoResumo": "Quinolona respiratória de quarta geração indicada para sinusite, exacerbação de bronquite, pneumonia comunitária e doença inflamatória pélvica.",
    "efeitosAdversosPrincipais": [
      "Prolongamento do intervalo QT (maior risco entre quinolonas)",
      "Náuseas e diarreia",
      "Tontura",
      "Tendinopatias",
      "Neuropatia periférica"
    ],
    "doseUsualReferencia": "Adultos: 400 mg uma vez ao dia (a cada 24 horas) VO ou EV.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar independente das refeições. EV: Solução pronta para infusão em frascos/bolsas de 250 mL (400 mg). Administrar em 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Frasco pronto para infusão. Não diluir adicionalmente ou misturar na mesma linha de acesso venoso com outros fármacos.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar rigorosamente o ECG (moxifloxacino possui alto potencial de prolongar o intervalo QT e causar arritmias fatais - Torsades de Pointes).",
      "Evitar o uso em pacientes com hipocalemia grave não corrigida ou que usem antiarrítmicos de classe IA e III.",
      "Infundir EV estritamente em bomba de infusão em 60 minutos. Não infundir em bolus.",
      "Orientar o paciente a suspender o uso imediato diante de qualquer sintoma de dor ou inflamação de tendões."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Avalox (Bayer) e FDA warnings",
    "fontesClinicas": {
      "indicacao": "Bula Avalox",
      "dose": "DailyMed/NIH - Moxifloxacin",
      "vias": "Bula profissional",
      "diluicao": "Guia de infusão de soluções prontas"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 400,
      "observacao": "Dose padrão de 400mg/dia. Uso pediátrico é restrito devido ao risco de artropatia. Ajuste de dose não é necessário em insuficiência renal ou hepática."
    }
  },
  {
    "id": "clindamicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Clindamicina",
    "nomesComerciais": [
      "Dalacin C",
      "Clindamin",
      "Clinbax"
    ],
    "indicacaoResumo": "Lincosamida indicada para infecções por anaeróbios, infecções de pele e tecidos moles graves, osteomielite e infecções intra-abdominais.",
    "efeitosAdversosPrincipais": [
      "Diarreia por Clostridioides difficile (colite pseudomembranosa)",
      "Parada cardiorrespiratória (se infusão EV rápida sem diluir)",
      "Gosto metálico",
      "Tromboflebite",
      "Erupção cutânea"
    ],
    "doseUsualReferencia": "VO: 150 mg a 450 mg a cada 6 ou 8 horas. EV: 600 mg a 900 mg a cada 8 horas (limite usual de 2,7g/dia em infecções graves).",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Aplicação profunda (limite de 600 mg por aplicação). EV: NUNCA FAZER EM BOLUS DIRETO. Diluir a ampola (600 mg em no mínimo 50 mL ou 900 mg em 100 mL de SF 0,9% ou SG 5% para concentração < 18 mg/mL). Infundir em 20 a 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Totalmente compatível com SF 0,9% e SG 5%. A infusão de clindamicina concentrada ou rápida pode desencadear arritmias graves e parada cardíaca.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: NUNCA administrar clindamicina EV sem diluir (em bolus direto). Há risco imediato de colapso cardiovascular e parada cardíaca.",
      "Controlar o ritmo e tempo de infusão (600 mg infundir em 20-30 min; 900 mg infundir em 30-40 min; 1200 mg infundir em 60 min).",
      "Monitorar a ocorrência de diarreia aquosa grave com cólicas abdominais (avaliar risco de colite pseudomembranosa por proliferação de C. difficile).",
      "Inspecionar acesso venoso periférico a cada infusão (pH ácido causa flebite)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Dalacin C (Pfizer), Alertas de Segurança ISMP e Guia ASHP",
    "fontesClinicas": {
      "indicacao": "Bula Dalacin C",
      "dose": "DailyMed/NIH - Clindamycin phosphate injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Information (Restrição de infusão em bolus)"
    },
    "faixaDoseSegura": {
      "minMgKg": 8,
      "maxMgKg": 20,
      "maxDiariaMg": 2700,
      "observacao": "Dose pediátrica usual: 8-20 mg/kg/dia divididos em 3-4 doses. Em adultos, limite de 2,7g/dia. Infusão EV deve ser lenta para evitar hipotensão."
    }
  },
  {
    "id": "gentamicina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Gentamicina",
    "nomesComerciais": [
      "Garamicina",
      "Gentamicina Sódica"
    ],
    "indicacaoResumo": "Aminoglicosídeo para infecções graves causadas por bacilos gram-negativos aeróbios (sepse, infecções urinárias complicadas, endocardite).",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade (lesão renal aguda)",
      "Ototoxicidade irreversível (vestibular e coclear)",
      "Bloqueio neuromuscular",
      "Dor no local IM",
      "Hipersensibilidade"
    ],
    "doseUsualReferencia": "Adultos: 3 a 5 mg/kg/dia EV/IM administrados em dose única diária (preferencial) ou divididos em 3 doses. Crianças: 2 a 2,5 mg/kg a cada 8h.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Aplicar sem diluir, profundamente no glúteo. EV: Diluir a dose prescrita em 50 a 200 mL de SF 0,9% ou SG 5% (concentração máxima recomendada de 1 mg/mL). Infundir em 30 a 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e SG 5%. Incompatível fisicamente com penicilinas (não infundir na mesma linha de acesso venoso).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Aminoglicosídeos são altamente nefrotóxicos e ototóxicos. Monitorar rigorosamente creatinina sérica, ureia e volume urinário diário.",
      "Avaliar queixas auditivas (zumbido, perda de acuidade auditiva) e de equilíbrio (tontura, ataxia) - notificar imediatamente a equipe médica.",
      "Infundir EV lentamente em 30 a 60 minutos para reduzir o risco de bloqueio neuromuscular e ototoxicidade.",
      "Não administrar simultaneamente com outros fármacos nefrotóxicos (ex: vancomicina, anfotericina B, furosemida)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Garamicina (Schering-Plough) e Diretrizes de Monitorização Terapêutica (TDM)",
    "fontesClinicas": {
      "indicacao": "Bula Garamicina",
      "dose": "Guidelines de Dosagem em Dose Única Diária (Stanford Guide)",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Information"
    },
    "faixaDoseSegura": {
      "minMgKg": 2,
      "maxMgKg": 5,
      "maxDiariaMg": 500,
      "observacao": "Monitorar função renal e níveis séricos. Dose única diária é preferencial. Ajustar dose conforme clearance de creatinina. Risco de ototoxicidade."
    }
  },
  {
    "id": "amicacina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Amicacina",
    "nomesComerciais": [
      "Novamin",
      "Amicacina Sódica"
    ],
    "indicacaoResumo": "Aminoglicosídeo de escolha para infecções graves causadas por gram-negativos resistentes a outros aminoglicosídeos.",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade (insuficiência renal aguda)",
      "Ototoxicidade coclear e vestibular (perda auditiva, zumbido)",
      "Bloqueio neuromuscular",
      "Erupção cutânea"
    ],
    "doseUsualReferencia": "Adultos: 15 mg/kg/dia EV ou IM administrados uma vez ao dia (dose única diária) ou divididos em duas tomadas (7,5 mg/kg a cada 12h). Crianças: 15 a 22,5 mg/kg/dia.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Aplicar puro, profundamente. EV: Diluir a dose prescrita em 100 a 200 mL de SF 0,9% ou SG 5% (concentração ideal de 0,25 a 5 mg/mL). Infundir em 30 a 60 minutos (em pediatria, infundir em 1 a 2 horas).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Incompatível em solução com beta-lactâmicos (não misturar ou infundir juntos na mesma via de infusão).",
    "cuidadosRapidosEnfermagem": [
      "Monitorar a função renal (creatinina sérica) no início e a cada 2-3 dias durante a terapia.",
      "Controlar balanço hídrico diário rigoroso (notificar oligúria).",
      "Realizar monitoramento de queixas de zumbido, perda auditiva ou vertigem.",
      "Evitar associação com outros fármacos ototóxicos ou nefrotóxicos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Novamin e Guia Sanford de Antimicrobianos",
    "fontesClinicas": {
      "indicacao": "Bula Novamin (Bristol-Myers Squibb)",
      "dose": "Guia Sanford",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Information"
    },
    "faixaDoseSegura": {
      "minMgKg": 7.5,
      "maxMgKg": 22.5,
      "maxDiariaMg": 1500,
      "observacao": "Dose máxima diária usual de 1500mg. Monitorar função renal e níveis séricos. Ajustar dose em insuficiência renal. Infundir em 30-60 minutos."
    }
  },
  {
    "id": "imipenem",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Imipenem",
    "nomesComerciais": [
      "Tienam",
      "Imipenem + Cilastatina Sódica"
    ],
    "indicacaoResumo": "Carbapenêmico indicado para infecções intra-abdominais complicadas, sepse, pneumonias nosocomiais e infecções polimicrobianas graves.",
    "efeitosAdversosPrincipais": [
      "Convulsões (principalmente em nefropatas ou altas doses)",
      "Náuseas e vômitos (associados a infusão rápida)",
      "Diarreia e colite",
      "Erupção cutânea",
      "Tromboflebite"
    ],
    "doseUsualReferencia": "Adultos: 500 mg a 1 g EV a cada 6 ou 8 horas. Crianças: 15 a 25 mg/kg a cada 6 horas (máximo 4g/dia).",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV: Reconstituir o frasco de 500 mg com 10 mL de SF 0,9% ou SG 5%. Agitar bem até obter solução límpida. DILUIR obrigatoriamente a solução reconstituída em 100 mL de SF 0,9% ou SG 5%. Infundir 500 mg em 20-30 min, e doses de 1 g em 40-60 min.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e SG 5%. A cilindrina impede a degradação renal do imipenem.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Risco de convulsões induzidas pelo imipenem, especialmente em idosos, portadores de lesões prévias do SNC e pacientes com insuficiência renal que não receberam ajuste de dose.",
      "Controlar rigorosamente a velocidade de infusão EV. Se o paciente relatar náuseas ou iniciar vômitos durante a infusão, reduza o gotejamento/velocidade da bomba.",
      "Monitore sinais de hipersensibilidade (urticária, erupções, febre medicamentosa).",
      "Incompatibilidade física: Não administrar na mesma via de infusão com ganciclovir ou aminas vasoativas."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tienam (MSD) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Tienam",
      "dose": "DailyMed/NIH - Imipenem and cilastatin",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 25,
      "maxDiariaMg": 4000,
      "observacao": "Dose máxima diária de 4g. Ajustar dose em pacientes com insuficiência renal. Infundir lentamente para reduzir risco de convulsões."
    }
  },
  {
    "id": "oxacilina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Oxacilina",
    "nomesComerciais": [
      "Staficilin-N",
      "Oxacilina Sódica"
    ],
    "indicacaoResumo": "Penicilina resistente à penicilinase indicada no tratamento de infecções graves causadas por Staphylococcus aureus sensíveis (MSSA).",
    "efeitosAdversosPrincipais": [
      "Tromboflebite severa (altamente irritante)",
      "Hepatotoxicidade (elevação de transaminases)",
      "Reações de hipersensibilidade (urticária, anafilaxia)",
      "Neutropenia (uso prolongado)",
      "Nefrite intersticial"
    ],
    "doseUsualReferencia": "Adultos: 1 g a 2 g EV a cada 4 ou 6 horas. Crianças: 100 a 200 mg/kg/dia divididos a cada 6 horas.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "IM: Reconstituir com 2,7 mL de Água para Injeção. EV Direto: Reconstituir 500 mg com 5 mL de Água para Injeção e injetar muito lentamente (5 a 10 min). Infusão EV intermitente: Diluir a dose reconstituída em 50 a 100 mL de SF 0,9% (infundir em 30 a 60 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e SG 5%. Devido ao risco extremo de flebite e extravasamento com necrose local, a via EV direta deve ser evitada.",
    "cuidadosRapidosEnfermagem": [
      "Oxacilina é extremamente irritativa para o endotélio venoso. Avaliar frequentemente o local do acesso venoso para dor, edema, eritema (flebite). Alternar o sítio de punção se necessário.",
      "Sempre que possível, infundir em veias de grande calibre ou acesso venoso central.",
      "Monitorar a função hepática (TGO/TGP) e hemograma (risco de neutropenia reversível em tratamentos > 2 semanas).",
      "Monitorar diurese (risco de nefrite intersticial aguda)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Staficilin-N (ABL) e Diretrizes de Infusão de Antimicrobianos",
    "fontesClinicas": {
      "indicacao": "Bula Staficilin-N",
      "dose": "Guia Sanford / Rename",
      "vias": "Bula profissional",
      "diluicao": "Guia ASHP e Práticas de Enfermagem de Infusão (INS)"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 50,
      "maxDiariaMg": 12000,
      "observacao": "Dose pediátrica: 100-200mg/kg/dia (dividir 6/6h). Dose adulto: 1-2g a cada 4-6h. Monitorar função renal e hepática em tratamentos prolongados."
    }
  },
  {
    "id": "ampicilina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Ampicilina",
    "nomesComerciais": [
      "Binotal",
      "Ampicilina Sódica"
    ],
    "indicacaoResumo": "Penicilina de amplo espectro para meningites (Listeria monocytogenes), endocardites (Enterococcus spp.), infecções urinárias e respiratórias.",
    "efeitosAdversosPrincipais": [
      "Reação de hipersensibilidade (urticária, rash maculopapular)",
      "Diarreia e náuseas",
      "Flebite local",
      "Nefrite intersticial",
      "Convulsões (em altas doses EV)"
    ],
    "doseUsualReferencia": "VO: 250 mg a 500 mg a cada 6 horas. EV: 1 g a 2 g a cada 4 ou 6 horas. Meningite/Endocardite: até 12g/dia EV.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Administrar de estômago vazio (1h antes ou 2h depois de comer). IM: Diluir 1g em 3,5 mL de Água para Injeção. EV Direto: Diluir 1g em 10 mL de Água para Injeção e infundir em 3-5 min. Infusão EV: Diluir em 50 a 100 mL de SF 0,9% (infundir em 15 a 30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "ESTABILIDADE CRÍTICA: Diluir EXCLUSIVAMENTE em SF 0,9%. Ampicilina é quimicamente instável em soluções ácidas como Soro Glicosado (perde potência rapidamente). A infusão deve terminar em no máximo 1 hora após reconstituição.",
    "cuidadosRapidosEnfermagem": [
      "Atenção ao risco de reações alérgicas graves (choque anafilático) - ter kit de emergência disponível.",
      "Sempre diluir e infundir em Cloreto de Sódio 0,9%. Não usar Soro Glicosado.",
      "Evitar a permanência do frasco diluído em temperatura ambiente por tempo superior ao recomendado devido à rápida degradação do fármaco.",
      "Diferenciar o rash benigno (comum em pacientes com mononucleose que usam ampicilina) de uma reação alérgica verdadeira."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Binotal (Bayer) e Diretrizes ASHP de Injetáveis",
    "fontesClinicas": {
      "indicacao": "Bula Binotal",
      "dose": "Stanford Guide / Rename",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Information (Incompatibilidade com glicose)"
    },
    "faixaDoseSegura": {
      "minMgKg": 25,
      "maxMgKg": 50,
      "maxDiariaMg": 12000,
      "observacao": "Dose pediátrica usual: 50-200mg/kg/dia. Em meningites, dose máxima de 12g/dia. Ajustar dose em caso de insuficiência renal."
    }
  },
  {
    "id": "sulfametoxazol-trimetoprima",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Sulfametoxazol + trimetoprima",
    "nomesComerciais": [
      "Bactrim",
      "Infectrin",
      "Bactropin"
    ],
    "indicacaoResumo": "Associação de sulfamídico com diaminopirimidina para pneumocistose, infecção urinária, toxoplasmose e infecções respiratórias.",
    "efeitosAdversosPrincipais": [
      "Precipitação de cristais na solução (muito comum se diluído incorretamente)",
      "Hipercalemia",
      "Reações dermatológicas graves (Síndrome de Stevens-Johnson)",
      "Mielossupressão",
      "Nefrotoxicidade"
    ],
    "doseUsualReferencia": "VO: 400/80 mg a 800/160 mg a cada 12 horas. EV (Pneumocistose): 15 a 20 mg/kg/dia (baseado no trimetoprima) dividido a cada 6 ou 8 horas.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Administrar com alimentos. EV: DILUIÇÃO CRÍTICA. Cada ampola de 5 mL (400/80 mg) exige DILUIÇÃO OBRIGATÓRIA em 125 mL de SG 5% ou SF 0,9% (nunca fazer menos diluído). Infundir em 60 a 90 minutos. A solução deve ser infundida em até 6h (estabilidade).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser diluído em SF 0,9% ou SG 5%. Atenção: se a solução apresentar turbidez, partículas ou cristais precipitados, DESCARTE IMEDIATAMENTE (nunca infundir!).",
    "cuidadosRapidosEnfermagem": [
      "Inspecionar visualmente o frasco de infusão durante todo o período de administração à procura de precipitação de cristais. A diluição insuficiente ou refrigeração da solução reconstituída induz precipitação química rápida.",
      "Controlar balanço hídrico e estimular ingestão de líquidos para prevenir cristalúria.",
      "Monitorar aparecimento de exantema ou lesões em mucosas (notificar e suspender o uso imediatamente devido ao risco de Síndrome de Stevens-Johnson).",
      "Monitorar potássio sérico (trimetoprima age como poupador de potássio nos túbulos renais)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Bactrim EV/VO (Roche) e Guia de Diluição e Preparo de Injetáveis HCFMUSP",
    "fontesClinicas": {
      "indicacao": "Bula Bactrim",
      "dose": "DailyMed/NIH - Sulfamethoxazole and Trimethoprim injection",
      "vias": "Bula profissional",
      "diluicao": "Guia de Preparo HCFMUSP / Manual de Incompatibilidades"
    },
    "faixaDoseSegura": {
      "minMgKg": 6,
      "maxMgKg": 20,
      "maxDiariaMg": 960,
      "observacao": "Doses baseadas no componente trimetoprima. Em pediatria, a dose usual é 8mg/kg/dia. Ajustar dose em pacientes com insuficiência renal."
    }
  },
  {
    "id": "nitrofurantoina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Nitrofurantoína",
    "nomesComerciais": [
      "Macrodantina",
      "Nitrofurantoína"
    ],
    "indicacaoResumo": "Antisséptico urinário indicado exclusivamente para profilaxia e tratamento de infecções do trato urinário inferior (cistites) não complicadas.",
    "efeitosAdversosPrincipais": [
      "Náuseas e vômitos intensos",
      "Toxicidade pulmonar crônica (fibrose intersticial)",
      "Urina de coloração escura (amarelo-acastanhada)",
      "Neuropatia periférica",
      "Anemia hemolítica (em portadores de deficiência de G6PD)"
    ],
    "doseUsualReferencia": "Adultos: 50 mg a 100 mg a cada 6 horas VO por 5 a 7 dias. Profilaxia: 50 mg a 100 mg ao deitar.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Apresentação oral (cápsulas). Administrar estritamente acompanhado de alimentos ou leite.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (medicamento de uso exclusivamente oral).",
    "cuidadosRapidosEnfermagem": [
      "Administrar obrigatoriamente junto com as refeições ou leite para retardar o esvaziamento gástrico, melhorando a absorção do fármaco e mitigando a náusea/irritação gástrica.",
      "Orientar o paciente que o uso deste medicamento altera a cor da urina para amarelo-escuro ou acastanhado, o que é um efeito inofensivo.",
      "Monitore o aparecimento de tosse, dispneia ou dor torácica (sinais precoces de toxicidade pulmonar aguda/crônica).",
      "Contraindicado em pacientes com depuração de creatinina < 30 mL/min (o fármaco não atinge concentrações terapêuticas na urina e acumula sistemicamente causando toxicidade)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Macrodantina (Eurofarma) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Macrodantina",
      "dose": "DailyMed/NIH - Nitrofurantoin macrocrystals",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 1.25,
      "maxMgKg": 1.75,
      "maxDiariaMg": 400,
      "observacao": "Dose pediátrica usual: 5-7 mg/kg/dia divididos em 4 doses. Contraindicado em pacientes com insuficiência renal (ClCr < 30-60 mL/min) e neonatos."
    }
  },
  {
    "id": "doxiciclina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Doxiciclina",
    "nomesComerciais": [
      "Vibramicina",
      "Doxitec",
      "Doxiciclina"
    ],
    "indicacaoResumo": "Tetraciclina para tratamento de infecções como clamídia, febre maculosa, DSTs, acne grave, cólera e malária.",
    "efeitosAdversosPrincipais": [
      "Esofagite e ulceração esofágica (se deitado logo após tomar)",
      "Fotossensibilidade grave",
      "Alteração de cor dos dentes em desenvolvimento",
      "Náuseas e diarreia",
      "Flebite local (EV)"
    ],
    "doseUsualReferencia": "VO/EV: 100 mg a cada 12 horas ou 200 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Ingerir com um copo cheio de água (200 mL) em posição ereta (sentado ou em pé). EV: Reconstituir o frasco-ampola com 10 mL de Água para Injeção. DILUIR obrigatoriamente a solução reconstituída em 100 a 250 mL de SF 0,9% ou SG 5%. Infundir lentamente em 1 a 4 horas. Proteger a solução da luz durante a infusão.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Soluções diluídas devem ser protegidas da luz direta do sol.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO VO: Orientar o paciente a nunca se deitar por pelo menos 30 a 60 minutos após a ingestão do comprimido de doxiclina para prevenir refluxo do medicamento e consequente esofagite erosiva ou ulceração de esôfago.",
      "Infundir EV lentamente (mínimo de 1 hora) e inspecionar o acesso periférico (medicamento muito irritativo para a parede do vaso).",
      "Evitar a administração VO com leite, derivados ou antiácidos (o cálcio e metais quelam a tetraciclina, inativando sua absorção).",
      "Orientar o paciente sobre o uso de protetor solar e evitar exposição ao sol (alto risco de fotossensibilidade)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Vibramicina (Pfizer) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Vibramicina",
      "dose": "DailyMed/NIH - Doxycycline hyclate injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Guide to Injectable Drugs (Instruções de proteção contra luz e esofagite)"
    },
    "faixaDoseSegura": {
      "minMgKg": 2,
      "maxMgKg": 4,
      "maxDiariaMg": 200,
      "observacao": "Dose pediátrica (acima de 8 anos): 2-4 mg/kg/dia. Em adultos, dose máxima de 200mg/dia. Evitar em menores de 8 anos devido ao risco de manchas dentais."
    }
  },
  {
    "id": "linezolida",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Linezolida",
    "nomesComerciais": [
      "Zyvox",
      "Linezolida"
    ],
    "indicacaoResumo": "Oxazolidinona indicada para pneumonia nosocomial e comunitária, infecções de pele complicadas causadas por patógenos gram-positivos multiresistentes (MRSA, VRE).",
    "efeitosAdversosPrincipais": [
      "Mielossupressão (anemia, trombocitopenia, leucopenia)",
      "Síndrome serotoninérgica (se associada a antidepressivos)",
      "Acidose lática",
      "Neuropatia periférica e óptica (uso prolongado)",
      "Diarreia"
    ],
    "doseUsualReferencia": "Adultos: 600 mg VO ou EV a cada 12 horas. Crianças: 10 mg/kg a cada 8 horas (menores de 12 anos).",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar independente de alimentos. EV: Bolsa de infusão pronta para uso de 300 mL (600 mg). Administrar em 30 a 120 minutos. Proteger a bolsa na embalagem protetora até o momento do uso.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Bolsa pronta para infusão. Não congelar. A solução pode apresentar coloração amarelada que não afeta a eficácia.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar hemograma completo semanalmente devido ao risco significativo de trombocitopenia e anemia (mielossupressão reversível após parada do uso).",
      "ALERTA DE SEGURANÇA: Linezolida é um inibidor reversível e não seletivo da monoamina oxidase (iMAO). Evitar uso concomitante com antidepressivos serotoninérgicos (ISRS, venlafaxina) pelo risco de Síndrome Serotoninérgica grave (febre, tremores, rigidez, confusão).",
      "Não administrar em bolus. Infundir a solução pronta em 30 a 120 minutos em bomba de infusão.",
      "Orientar o paciente a evitar o consumo excessivo de alimentos ricos em tiramina (queijos curados, vinhos, chope) para evitar crises hipertensivas."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Zyvox (Pfizer), DailyMed/NIH e Alertas de Farmacovigilância da ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula Zyvox",
      "dose": "DailyMed/NIH - Linezolid injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Injetáveis do fabricante",
      "altoRisco": "Alerta FDA e ANVISA sobre Risco de Síndrome Serotoninérgica"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 10,
      "maxDiariaMg": 1200,
      "observacao": "Crianças <12 anos: 10mg/kg a cada 8h. Adultos: 600mg a cada 12h. Monitorar hemograma semanalmente devido ao risco de mielossupressão."
    }
  },
  {
    "id": "tigeciclina",
    "grupo": "Antibióticos",
    "nomeFarmaco": "Tigeciclina",
    "nomesComerciais": [
      "Tygacil",
      "Tigeciclina"
    ],
    "indicacaoResumo": "Glicilciclina para infecções intra-abdominais complicadas, infecções de pele e tecidos moles complexas e pneumonia comunitária grave.",
    "efeitosAdversosPrincipais": [
      "Náuseas e vômitos intensos (muito frequentes)",
      "Pancreatite aguda bacteremia/aumento de mortalidade global",
      "Elevação de transaminases e bilirrubinas",
      "Prolongamento de TTPa",
      "Cefaleia"
    ],
    "doseUsualReferencia": "Adultos: Dose de ataque de 100 mg EV, seguida de 50 mg EV a cada 12 horas. Crianças: uso restrito e dosado por peso.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Reconstituir o frasco-ampola de 50 mg com 5,3 mL de SF 0,9% ou SG 5% para obter 10 mg/mL. Diluir a dose prescrita em 100 mL de SF 0,9% ou SG 5% (concentração final máxima de 1 mg/mL). Infundir em 30 a 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Fisicamente compatível com SF 0,9% e SG 5%. A solução diluída final deve apresentar coloração amarelo-alaranjada clara.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar a ocorrência de náuseas e vômitos (ocorrem em mais de 30% dos pacientes, geralmente nos primeiros dias). Pré-medicar com antieméticos conforme protocolo.",
      "Monitorar amilase e lipase séricas se o paciente desenvolver dor abdominal intensa (risco de pancreatite aguda induzida por tigeciclina).",
      "Monitorar exames de coagulação (RNI/TTPa) e função hepática regularmente.",
      "ATENÇÃO: Estudos apontam um aumento na mortalidade geral associada ao uso de tigeciclina em comparação com outros antibióticos em infecções graves. Reservar seu uso quando outras terapias falharem."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tygacil (Pfizer) e Alertas de Segurança FDA",
    "fontesClinicas": {
      "indicacao": "Bula Tygacil",
      "dose": "DailyMed/NIH - Tigecycline injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide",
      "altoRisco": "FDA Drug Safety Communication - Risco de mortalidade aumentada"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Dose de ataque: 100mg. Dose de manutenção: 50mg a cada 12h. Uso pediátrico restrito a casos graves; requer ajuste rigoroso por peso e supervisão."
    }
  },
  {
    "id": "fluconazol",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Fluconazol",
    "nomesComerciais": [
      "Zoltec",
      "Candizol",
      "Flucazol"
    ],
    "indicacaoResumo": "Antifúngico triazólico indicado para candidíase vaginal, oral, esofágica, sistêmica e meningite criptocócica.",
    "efeitosAdversosPrincipais": [
      "Elevação de enzimas hepáticas",
      "Prolongamento do intervalo QT",
      "Cefaleia e tontura",
      "Náuseas e dor abdominal",
      "Erupção cutânea"
    ],
    "doseUsualReferencia": "VO: 150 mg dose única (candidíase vaginal) ou 100 mg a 400 mg diários. EV: 200 mg a 400 mg diários por infusão lenta.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Cápsula tomada independente de alimentos. EV: Frascos/bolsas prontos para uso contendo 2 mg/mL em SF 0,9%. Infundir a uma velocidade máxima de 200 mg por hora (normalmente infundir em 60 minutos).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Apresentação EV vem formulada em soro fisiológico. Não misturar na mesma linha de infusão com outros fármacos.",
    "cuidadosRapidosEnfermagem": [
      "Infundir EV por infusão intermitente em bomba de infusão em pelo menos 60 minutos. Nunca administrar rápido.",
      "Monitorar função hepática (enzimas transaminases) durante tratamento prolongado.",
      "Atentar para o risco de prolongamento do intervalo QT no ECG, especialmente quando associado a outros fármacos de risco.",
      "Interações medicamentosas: Fluconazol aumenta a concentração sérica de fenitoína, varfarina, sulfanilureias e ciclosporina."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Zoltec (Pfizer) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Zoltec",
      "dose": "DailyMed/NIH - Fluconazole injection",
      "vias": "Bula profissional",
      "diluicao": "Instruções de infusão de soluções prontas"
    },
    "faixaDoseSegura": {
      "minMgKg": 3,
      "maxMgKg": 12,
      "maxDiariaMg": 800,
      "observacao": "Dose pediátrica usual: 3-12 mg/kg/dia. Em adultos, dose máxima de 800mg/dia em casos graves. Ajustar dose em pacientes com insuficiência renal."
    }
  },
  {
    "id": "cetoconazol",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Cetoconazol",
    "nomesComerciais": [
      "Nizoral",
      "Cetoconax",
      "Cenozol"
    ],
    "indicacaoResumo": "Antifúngico imidazólico para micoses cutâneas, dermatite seborreica ou infecções fúngicas sistêmicas refratárias.",
    "efeitosAdversosPrincipais": [
      "Hepatotoxicidade grave (indução de necrose hepática)",
      "Insuficiência adrenal (bloqueio da síntese de cortisol)",
      "Náuseas e vômitos",
      "Prurido e irritação local (uso tópico)"
    ],
    "doseUsualReferencia": "VO: 200 mg a 400 mg uma vez ao dia. Tópico: aplicar 1 a 2 vezes ao dia.",
    "viasAdministracao": [
      "VO",
      "Tópico"
    ],
    "preparoDiluicao": "VO: Administrar obrigatoriamente durante as refeições principais para melhorar a dissolução e absorção ácida. Tópico: limpar e secar a área antes de aplicar.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (apresentações oral e tópica).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: O cetoconazol oral está associado a episódios de hepatotoxicidade severa, incluindo falência hepática com necessidade de transplante. Monitorar rigorosamente enzimas hepáticas (TGO, TGP, Bilirrubinas) semanalmente.",
      "Avaliar sinais de hepatotoxicidade (icterícia, urina escura, fezes claras, fadiga extrema, dor em hipocôndrio direito).",
      "Atentar para sinais de insuficiência adrenal devido à inibição do citocromo P450 adrenal (hipotensão postural, fadiga, hiponatremia).",
      "Evitar o uso de antiácidos, inibidores da bomba de prótons ou bloqueadores H2 até 2 horas após tomar o cetoconazol."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Alertas FDA sobre Hepatotoxicidade do Cetoconazol Oral e Bula Nizoral (Janssen-Cilag)",
    "fontesClinicas": {
      "indicacao": "Bula Nizoral",
      "dose": "DailyMed/NIH - Ketoconazole tablet",
      "vias": "Bula profissional",
      "altoRisco": "FDA Boxed Warning - Hepatotoxicity and Adrenal Insufficiency"
    },
    "faixaDoseSegura": {
      "minMgKg": 3.3,
      "maxMgKg": 6.6,
      "maxDiariaMg": 400,
      "observacao": "Uso sistêmico restrito devido ao risco de hepatotoxicidade. Monitorar enzimas hepáticas. Contraindicado em hepatopatias."
    }
  },
  {
    "id": "itraconazol",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Itraconazol",
    "nomesComerciais": [
      "Sporanox",
      "Itraplat",
      "Itraconazol"
    ],
    "indicacaoResumo": "Antifúngico triazólico para blastomicose, histoplasmose, aspergilose, onicomicoses e esporotricose.",
    "efeitosAdversosPrincipais": [
      "Insuficiência cardíaca congestiva (pode precipitar edema agudo de pulmão)",
      "Hepatotoxicidade",
      "Hipocalemia",
      "Distúrbios gastrointestinais",
      "Neuropatia periférica"
    ],
    "doseUsualReferencia": "VO: 100 mg a 200 mg uma ou duas vezes ao dia. Dose máxima de 400 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "VO: Cápsulas devem ser administradas imediatamente após uma refeição completa (exige acidez gástrica para absorção). A solução oral deve ser tomada sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (apresentação oral).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Não administrar em pacientes com disfunção ventricular ou histórico de insuficiência cardíaca congestiva (itraconazol possui efeito inotrópico negativo relevante). Monitorar sinais de IC (edema periférico, estertores pulmonares, dispneia).",
      "Monitorar função hepática e eletrólitos (potássio sérico).",
      "Orientar o paciente a não tomar o medicamento concomitantemente com antiácidos ou IBP (omeprazol)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Sporanox (Janssen-Cilag) e Alerta FDA sobre Inotropismo Negativo",
    "fontesClinicas": {
      "indicacao": "Bula Sporanox",
      "dose": "DailyMed/NIH - Itraconazole",
      "vias": "Bula profissional",
      "altoRisco": "FDA Warning - Congestive Heart Failure"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 400,
      "observacao": "Dose máxima diária de 400mg. Monitorar função hepática e interações medicamentosas (CYP3A4). Administrar após refeição para melhor absorção."
    }
  },
  {
    "id": "nistatina",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Nistatina",
    "nomesComerciais": [
      "Micostatin",
      "Nistatina suspension"
    ],
    "indicacaoResumo": "Antifúngico indicado para prevenção e tratamento de candidíase oral (sapinho) e infecções fúngicas intestinais ou vaginais.",
    "efeitosAdversosPrincipais": [
      "Diarreia e náuseas (doses muito elevadas VO)",
      "Gosto ruim e irritação oral",
      "Irritação cutânea local (pomada)"
    ],
    "doseUsualReferencia": "VO (Candidíase oral): 400.000 a 600.000 UI 4 vezes ao dia. Pediatria: 100.000 a 200.000 UI 4 vezes ao dia.",
    "viasAdministracao": [
      "VO",
      "Tópico",
      "Vaginal"
    ],
    "preparoDiluicao": "VO (Suspensão): Agitar vigorosamente o frasco. Utilizar a colher de medida ou conta-gotas. Não diluir em água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente na técnica correta: reter a suspensão na boca o maior tempo possível, fazendo bochechos por toda a cavidade oral antes de engolir.",
      "Evitar comer, beber ou higienizar os dentes por no mínimo 30 minutos após a aplicação da suspensão oral.",
      "Em lactentes, aplicar metade da dose em cada lado da boca utilizando gaze estéril ou cotonete embebido na suspensão.",
      "Agitar a suspensão antes de cada uso. Conservar em temperatura ambiente."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "dosePorPeso",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Micostatin (Bristol-Myers Squibb) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Micostatin",
      "dose": "Manual de Pediatria e Rename",
      "vias": "Bula profissional",
      "diluicao": "Guia do produto"
    }
  },
  {
    "id": "anfotericina-b",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Anfotericina B",
    "nomesComerciais": [
      "Anforicin B",
      "Fungizone",
      "Amphocil"
    ],
    "indicacaoResumo": "Antifúngico polieno sistêmico de alta potência indicado para infecções fúngicas invasivas graves e leishmaniose visceral.",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade severa (quase universal na forma convencional)",
      "Reação infusional aguda (febre, calafrios, hipotensão, taquicardia)",
      "Hipocalemia e hipomagnesemia graves",
      "Broncoespasmo",
      "Anemia"
    ],
    "doseUsualReferencia": "Convencional (Desoxicolato): 0,5 a 1,5 mg/kg/dia EV. Lipossomal: 3 a 5 mg/kg/dia EV.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "DILUIÇÃO CRÍTICA. Reconstituir o pó de 50 mg exclusivamente com 10 mL de Água para Injeção estéril (não usar soro fisiológico ou com conservantes - precipita imediatamente). DILUIR a solução reconstituída exclusivamente em Soro Glicosado 5% (SG 5%) com pH > 4,2 para concentração final de 0,1 mg/mL. Infundir lentamente em 2 a 6 horas.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "EXTREMAMENTE INCOMPATÍVEL com Soro Fisiológico (SF 0,9%) ou soluções salinas. Precipita e forma turvação visual imediata. Diluir apenas com SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA. NUNCA misturar ou infundir com soluções contendo cloreto de sódio.",
      "Antes da infusão da Anfotericina B Convencional, realizar pré-hidratação com 500 a 1000 mL de SF 0,9% EV conforme prescrição (ajuda a atenuar a nefrotoxicidade).",
      "Realizar pré-medicação prescrita 30 minutos antes (geralmente antitérmico e anti-histamínico) para atenuar as reações infusionais agudas de calafrios e febre.",
      "Monitorar rigorosamente ureia, creatinina, potássio, magnésio e hemograma diários.",
      "Proteger o frasco de infusão e o equipo com capa fotoprotetora se o tempo de infusão ultrapassar 6 horas.",
      "Checar se a apresentação é Convencional ou Lipossomal. As doses diferem amplamente, risco de óbito por superdosagem da forma convencional."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Práticas de Segurança do ISMP, Guia de Diluição e Preparo HCFMUSP e Bula Fungizone",
    "fontesClinicas": {
      "indicacao": "Bula Fungizone (Bristol-Myers Squibb)",
      "dose": "ISMP Brasil - Erros de medicação com anfotericina B",
      "vias": "Bula profissional",
      "diluicao": "Guia ASHP e Manual de Incompatibilidades Físico-Químicas",
      "altoRisco": "ISMP - Medicamentos de Alta Vigilância / Anfotericina B"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 5,
      "observacao": "Diferenciar formulação: Desoxicolato (0,5-1,5 mg/kg/dia) vs Lipossomal (3-5 mg/kg/dia). Risco de nefrotoxicidade; monitorar função renal e eletrólitos."
    }
  },
  {
    "id": "terbinafina",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Terbinafina",
    "nomesComerciais": [
      "Lamisil",
      "Micosil",
      "Terbinafina"
    ],
    "indicacaoResumo": "Antifúngico alilamínico indicado para onicomicoses, tinea capitis, tinea pedis e outras infecções dermatofíticas.",
    "efeitosAdversosPrincipais": [
      "Distúrbios do paladar (perda temporária de paladar)",
      "Hepatotoxicidade (elevação de enzimas, hepatite)",
      "Dispepsia e náuseas",
      "Reações cutâneas graves (como psoríase pustular)"
    ],
    "doseUsualReferencia": "VO: 250 mg uma vez ao dia. Tópico: aplicar 1 ou 2 vezes ao dia por 1 a 2 semanas.",
    "viasAdministracao": [
      "VO",
      "Tópico"
    ],
    "preparoDiluicao": "VO: Administrar comprimido inteiro com um copo de água, independente das refeições. Tópico: higienizar o local afetado antes da aplicação.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (medicamento oral ou de aplicação tópica).",
    "cuidadosRapidosEnfermagem": [
      "Monitorar a função hepática (enzimas transaminases) no início e periodicamente em tratamentos sistêmicos prolongados (> 6 semanas).",
      "Orientar o paciente a notificar distúrbios ou perda de paladar (costuma reverter semanas após parar o uso).",
      "Investigar queixas de prurido ou erupções cutâneas graves durante o uso oral."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Lamisil (Novartis) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Lamisil",
      "dose": "DailyMed/NIH - Terbinafine tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 3,
      "maxMgKg": 6,
      "maxDiariaMg": 250,
      "observacao": "Dose pediátrica baseada em peso (3-6mg/kg/dia). Monitorar função hepática. Dose máxima absoluta de 250mg/dia para adultos."
    }
  },
  {
    "id": "miconazol",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Miconazol",
    "nomesComerciais": [
      "Daktarin",
      "Vodol",
      "Miconazol Creme"
    ],
    "indicacaoResumo": "Antifúngico de uso tópico e vaginal indicado para candidíase vulvovaginal, tinea pedis (pé de atleta) e candidíase cutânea.",
    "efeitosAdversosPrincipais": [
      "Queimação local",
      "Prurido e eritema",
      "Cólica pélvica leve (após aplicação vaginal)"
    ],
    "doseUsualReferencia": "Creme vaginal: 1 aplicador cheio (cerca de 5g) inserido profundamente na vagina, uma vez ao dia, ao deitar-se, por 7 a 14 dias.",
    "viasAdministracao": [
      "Tópico",
      "Vaginal"
    ],
    "preparoDiluicao": "Uso tópico/vaginal. O aplicador deve ser preenchido completamente com o creme da bisnaga.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar a paciente a aplicar o creme vaginal em decúbito dorsal (deitada de costas), com os joelhos dobrados e separados, empurrando o aplicador suavemente e esvaziando-o o mais profundo possível na cavidade vaginal.",
      "Instruir a paciente a realizar a aplicação preferencialmente à noite, antes de dormir, para otimizar o tempo de retenção do creme.",
      "Não interromper o tratamento durante o período menstrual.",
      "O miconazol creme vaginal contém óleos que podem danificar preservativos de látex ou diafragmas. Orientar abstinência ou outros métodos contraceptivos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Daktarin / Miconazol Creme Vaginal e ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula de miconazol nitrato creme",
      "dose": "Instruções de bula profissional",
      "vias": "Manual de aplicação tópica"
    }
  },
  {
    "id": "clotrimazol",
    "grupo": "Antifúngicos",
    "nomeFarmaco": "Clotrimazol",
    "nomesComerciais": [
      "Gino-Canesten",
      "Canesten creme",
      "Clotrimix"
    ],
    "indicacaoResumo": "Antifúngico imidazólico para candidíase vaginal, micoses cutâneas e intertrigo.",
    "efeitosAdversosPrincipais": [
      "Irritação local",
      "Sensação de queimação vaginal",
      "Dor abdominal pélvica leve",
      "Urticária local"
    ],
    "doseUsualReferencia": "Vaginal: 1 aplicador cheio (5g) ao deitar por 3 ou 6 dias, ou comprimido vaginal de 500 mg dose única. Creme tópico: aplicar 2 a 3 vezes ao dia.",
    "viasAdministracao": [
      "Tópico",
      "Vaginal"
    ],
    "preparoDiluicao": "Uso tópico e vaginal.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar a aplicação vaginal profunda com aplicador em decúbito dorsal ao deitar.",
      "O clotrimazol pode diminuir a eficácia de preservativos de látex. Avisar o paciente.",
      "Manter a higiene local adequada.",
      "Não realizar duchas vaginais ou usar absorventes internos durante o tratamento com creme vaginal."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Gino-Canesten (Bayer) e diretrizes ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula Gino-Canesten",
      "dose": "Diretrizes do fabricante",
      "vias": "Manual de boas práticas de enfermagem"
    }
  },
  {
    "id": "aciclovir",
    "grupo": "Antivirais",
    "nomeFarmaco": "Aciclovir",
    "nomesComerciais": [
      "Zovirax",
      "Hervirax",
      "Aciclovir"
    ],
    "indicacaoResumo": "Antiviral análogo de nucleosídeo para herpes simplex (tipo 1 e 2), herpes zoster, varicela e encefalite herpética.",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade obstrutiva (cristalúria e insuficiência renal aguda por precipitação nos túbulos)",
      "Neurotoxicidade (letargia, tremores, confusão mental, alucinações)",
      "Flebite local severa (pH alcalino)",
      "Náuseas e diarreia (VO)"
    ],
    "doseUsualReferencia": "VO: 200 mg a 800 mg de 4/4h (5 vezes ao dia) ou 12/12h. EV: 5 a 10 mg/kg a cada 8 horas (encefalite herpética: 10 mg/kg a cada 8h EV).",
    "viasAdministracao": [
      "VO",
      "EV",
      "Tópico"
    ],
    "preparoDiluicao": "VO: Pode ser ingerido com alimentos. EV: Reconstituir o frasco de 250 mg com 10 mL de Água para Injeção ou SF 0,9% (obtendo 25 mg/mL, pH aproximado de 11). DILUIR a solução reconstituída em no mínimo 50 a 100 mL de SF 0,9% ou SG 5% (concentração final < 7 mg/mL). Infundir em no mínimo 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Altamente compatível com SF 0,9% e SG 5%. Devido ao pH extremamente alcalino (pH 11), a administração concentrada ou em bolus causa necrose de tecido e flebite química severa.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: NUNCA administrar aciclovir EV em bolus direto. Infundir estritamente via bomba de infusão em no mínimo 60 minutos.",
      "Garantir hidratação vigorosa do paciente (geralmente hidratação EV concomitante ou incentivo à ingesta hídrica) nas 2 horas posteriores à infusão do aciclovir. Isso previne a cristalização do fármaco nos túbulos renais (nefropatia cristalina obstrutiva).",
      "Monitorar creatinina e ureia séricas diariamente.",
      "Avaliar e notificar imediatamente tremores, confusão ou letargia (neurotoxicidade reversível associada a níveis altos da droga, comum em doentes renais)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Zovirax (GlaxoSmithKline), ASHP Injectable Drug Information e Práticas de Segurança em Enfermagem",
    "fontesClinicas": {
      "indicacao": "Bula Zovirax VO/EV",
      "dose": "DailyMed/NIH - Acyclovir sodium injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição ASHP / Prevenção de Insuficiência Renal Aguda"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 10,
      "maxDiariaMg": 3000,
      "observacao": "Ajustar dose em insuficiência renal. Infundir EV lentamente (mínimo 1h) para prevenir cristalúria e nefrotoxicidade. Manter hidratação adequada."
    }
  },
  {
    "id": "oseltamivir",
    "grupo": "Antivirais",
    "nomeFarmaco": "Oseltamivir",
    "nomesComerciais": [
      "Tamiflu",
      "Oseltamivir"
    ],
    "indicacaoResumo": "Inibidor de neuraminidase indicado para profilaxia e tratamento de infecção pelo vírus Influenza (A e B).",
    "efeitosAdversosPrincipais": [
      "Náuseas e vômitos (frequentes no início do tratamento)",
      "Cefaleia",
      "Eventos neuropsiquiátricos anômalos (delírio, agitação, autolesão em adolescentes)"
    ],
    "doseUsualReferencia": "Adultos (Tratamento): 75 mg VO a cada 12 horas por 5 dias. Profilaxia: 75 mg VO uma vez ao dia por 10 dias. Crianças: doses adaptadas por peso.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral (cápsula ou suspensão reconstituída). Administrar junto com algum alimento para diminuir a incidência de náuseas.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica (droga oral).",
    "cuidadosRapidosEnfermagem": [
      "Iniciar o tratamento idealmente dentro de 48 horas após o surgimento dos primeiros sintomas de gripe para garantir máxima eficácia terapêutica.",
      "Tomar com leite ou alimentos para atenuar náuseas e vômitos, que costumam desaparecer após os dois primeiros dias.",
      "Monitorar e relatar alterações comportamentais anormais em crianças e adolescentes (agitação paradoxal, confusão, delírios) - embora raras, exigem vigilância de segurança."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tamiflu (Roche) e Diretrizes OMS de manejo de Influenza",
    "fontesClinicas": {
      "indicacao": "Bula Tamiflu",
      "dose": "Protocolo de Influenza do Ministério da Saúde Brasil",
      "vias": "Bula profissional",
      "diluicao": "Guia de reconstituição do fabricante"
    },
    "faixaDoseSegura": {
      "minMgKg": 2,
      "maxMgKg": 3,
      "maxDiariaMg": 150,
      "observacao": "Dose pediátrica baseada no peso. Ajustar dose em pacientes com insuficiência renal (ClCr < 60 mL/min). Tratamento padrão: 5 dias."
    }
  },
  {
    "id": "valaciclovir",
    "grupo": "Antivirais",
    "nomeFarmaco": "Valaciclovir",
    "nomesComerciais": [
      "Valtrex",
      "Valaciclovir"
    ],
    "indicacaoResumo": "Pró-fármaco do aciclovir indicado para herpes zoster, tratamento e supressão de herpes simplex e profilaxia de citomegalovírus (CMV) pós-transplante.",
    "efeitosAdversosPrincipais": [
      "Cefaleia",
      "Náuseas",
      "Tontura",
      "Púrpura trombocitopênica trombótica (PTT) em imunossuprimidos",
      "Dor abdominal"
    ],
    "doseUsualReferencia": "Herpes Simplex: 500 mg a 1g a cada 12h. Herpes Zoster: 1 g VO a cada 8 horas por 7 dias.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Comprimidos VO. Administrar com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir uma ingestão adequada de líquidos pelo paciente para evitar cristalúria.",
      "Monitorar a função renal em idosos ou pacientes nefropatas pré-existentes.",
      "Atentar para o risco de Púrpura Trombocitopênica Trombótica / Síndrome Hemolítico-Urêmica em pacientes gravemente imunocomprometidos (como HIV avançado ou transplantados)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Valtrex (GlaxoSmithKline) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Valtrex",
      "dose": "DailyMed/NIH - Valacyclovir",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 20,
      "maxMgKg": 40,
      "maxDiariaMg": 3000,
      "observacao": "Ajustar dose em pacientes com insuficiência renal. Dose máxima diária de 3g para Herpes Zoster. Monitorar função renal em idosos."
    }
  },
  {
    "id": "zidovudina",
    "grupo": "Antivirais",
    "nomeFarmaco": "Zidovudina",
    "nomesComerciais": [
      "AZT",
      "Retrovir"
    ],
    "indicacaoResumo": "Antirretroviral análogo de timidina (ITRN) indicado para tratamento de infecção pelo HIV e prevenção de transmissão vertical materno-infantil.",
    "efeitosAdversosPrincipais": [
      "Mielossupressão grave (anemia profunda e neutropenia)",
      "Acidose lática com hepatomegalia esteatótica grave",
      "Miopatia e fraqueza muscular",
      "Cefaleia e insônia",
      "Náuseas e vômitos"
    ],
    "doseUsualReferencia": "VO: 300 mg duas vezes ao dia. EV (Profilaxia em parto): 2 mg/kg no ataque de 1 hora, seguido de 1 mg/kg/hora em infusão contínua até o clampeamento do cordão umbilical.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Com ou sem alimentos. EV: Diluir a dose prescrita em SG 5% para concentração máxima de 4 mg/mL. Infundir a dose de ataque em 60 min, seguido de manutenção contínua.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Preferir SG 5% conforme bula de infusão obstétrica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar hemograma completo com alta frequência (hematócrito e contagem de neutrófilos). Anemia severa pode exigir hemotransfusão ou suspensão temporária do fármaco.",
      "Avaliar queixas de fraqueza muscular e dor muscular difusa (risco de miopatia associada ao uso prolongado de AZT).",
      "No contexto obstétrico, certificar-se da dose correta de ataque e manutenção EV durante o trabalho de parto, iniciando 4 horas antes da cesárea programada.",
      "Observar sinais de acidose lática (hiperventilação, fadiga, náuseas, vômitos)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Tratamento do HIV/Aids Ministério da Saúde e Bula Retrovir (GSK)",
    "fontesClinicas": {
      "indicacao": "Bula Retrovir VO/EV",
      "dose": "Protocolo Clínico e Diretrizes Terapêuticas (PCDT) para Manejo do HIV",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição de Antirretrovirais Ministério da Saúde"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 2,
      "maxDiariaMg": 600,
      "observacao": "Dose usual adulto 600mg/dia. Em neonatos, a dose deve ser ajustada conforme idade gestacional. Monitorar toxicidade hematológica (anemia/neutropenia)."
    }
  },
  {
    "id": "lamivudina",
    "grupo": "Antivirais",
    "nomeFarmaco": "Lamivudina",
    "nomesComerciais": [
      "Epivir",
      "3TC"
    ],
    "indicacaoResumo": "Antirretroviral análogo de citidina (ITRN) usado no tratamento de HIV-1 e Hepatite B crônica.",
    "efeitosAdversosPrincipais": [
      "Pancreatite (especialmente em crianças)",
      "Acidose lática",
      "Cefaleia, fadiga e insônia",
      "Náuseas e diarreia"
    ],
    "doseUsualReferencia": "Adultos: 150 mg a cada 12 horas ou 300 mg uma vez ao dia VO. Hepatite B crônica: 100 mg/dia VO.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser administrado independente da ingestão de alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente sobre a importância da adesão estrita ao tratamento (não pular doses) para evitar o desenvolvimento de resistência viral rápida.",
      "Monitorar queixas de dor abdominal severa, náuseas e vômitos, principalmente em crianças (risco de pancreatite aguda).",
      "Monitorar função renal (necessita ajuste de dose se ClCl < 50 mL/min).",
      "Não confundir as dosagens indicadas para HIV (150-300 mg) com as de Hepatite B (100 mg)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Epivir (GlaxoSmithKline) e PCDT HIV/Aids",
    "fontesClinicas": {
      "indicacao": "Bula Epivir",
      "dose": "DailyMed/NIH - Lamivudine",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 2,
      "maxMgKg": 4,
      "maxDiariaMg": 300,
      "observacao": "Dose pediátrica usual: 4 mg/kg 2x ao dia (máx 300mg/dia). Ajustar dose em pacientes com insuficiência renal (ClCr < 50 mL/min)."
    }
  },
  {
    "id": "tenofovir",
    "grupo": "Antivirais",
    "nomeFarmaco": "Tenofovir",
    "nomesComerciais": [
      "Viread",
      "Tenofovir Disoproxil"
    ],
    "indicacaoResumo": "Antirretroviral nucleotídeo (ITRN) indicado para tratamento de HIV e Hepatite B crônica (HBV).",
    "efeitosAdversosPrincipais": [
      "Nefrotoxicidade (Síndrome de Fanconi, perda de fósforo)",
      "Perda de densidade mineral óssea (osteomalácia)",
      "Náuseas, diarreia e flatulência",
      "Acidose lática"
    ],
    "doseUsualReferencia": "Adultos: 300 mg VO uma vez ao dia, junto ou separado de refeições.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente no mesmo horário todos os dias.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar depuração de creatinina sérica e fósforo urinário/sérico no início e periodicamente (tenofovir pode causar lesão tubular renal grave, evoluindo para Síndrome de Fanconi).",
      "Avaliar e registrar queixas de dor óssea ou fraqueza muscular (sinais de osteomalácia / desmineralização).",
      "Reforçar a adesão ao tratamento continuado para controle das cargas virais de HIV ou HBV."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Viread (Gilead Sciences) e Recomendações de Nefrotoxicidade de Antirretrovirais",
    "fontesClinicas": {
      "indicacao": "Bula Viread",
      "dose": "DailyMed/NIH - Tenofovir disoproxil fumarate",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 8,
      "maxMgKg": 8,
      "maxDiariaMg": 300,
      "observacao": "Dose pediátrica usual: 8mg/kg/dia (máx 300mg). Ajustar dose em pacientes com insuficiência renal (ClCr < 50 mL/min)."
    }
  },
  {
    "id": "efavirenz",
    "grupo": "Antivirais",
    "nomeFarmaco": "Efavirenz",
    "nomesComerciais": [
      "Stocrin",
      "Efavirenz"
    ],
    "indicacaoResumo": "Antirretroviral não análogo de nucleosídeo (ITRNN) indicado para tratamento da infecção por HIV-1.",
    "efeitosAdversosPrincipais": [
      "Sintomas neurológicos do SNC (tontura, sonhos vívidos, insônia, alucinações)",
      "Ideação suicida e depressão grave",
      "Erupção cutânea / Rash maculopapular",
      "Hipercolesterolemia",
      "Hepatotoxicidade"
    ],
    "doseUsualReferencia": "Adultos: 600 mg VO uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Deve ser tomado com o estômago vazio, preferencialmente ao deitar.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE ENFERMAGEM: Orientar o paciente a tomar o efavirenz com o estômago vazio (pelo menos 2 horas após a última refeição) e imediatamente antes de deitar-se. Alimentos gordurosos aumentam a absorção e agravam significativamente os efeitos colaterais neurológicos (pesadelos, tontura, confusão).",
      "Monitorar ativamente sintomas psiquiátricos (depressão severa, ansiedade, agitação ou ideação suicida) e relatar imediatamente à equipe médica.",
      "Monitorar a ocorrência de exantema cutâneo nas primeiras semanas (geralmente autolimitado, mas monitorar para gravidade)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Stocrin (MSD) e PCDT HIV/Aids Ministério da Saúde",
    "fontesClinicas": {
      "indicacao": "Bula Stocrin",
      "dose": "DailyMed/NIH - Efavirenz",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 15,
      "maxDiariaMg": 600,
      "observacao": "Dose pediátrica baseada no peso (10-15 mg/kg/dia). Em adultos, dose fixa de 600 mg/dia. Administrar preferencialmente à noite para reduzir efeitos SNC."
    }
  },
  {
    "id": "ritonavir",
    "grupo": "Antivirais",
    "nomeFarmaco": "Ritonavir",
    "nomesComerciais": [
      "Norvir",
      "Ritonavir"
    ],
    "indicacaoResumo": "Inibidor de protease do HIV utilizado como \"potencializador farmacocinético\" (booster) para aumentar os níveis séricos de outros antirretrovirais.",
    "efeitosAdversosPrincipais": [
      "Distúrbios gastrointestinais severos (náuseas, diarreia, dor abdominal)",
      "Parestesia circum-oral e periférica",
      "Disgeusia (gosto ruim na boca)",
      "Hepatotoxicidade",
      "Dislipidemia e hiperglicemia"
    ],
    "doseUsualReferencia": "Como potencializador farmacocinético: 100 mg VO uma ou duas vezes ao dia. Como antiviral (raro): até 600 mg VO a cada 12h.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Comprimidos devem ser ingeridos inteiros e obrigatoriamente com alimentos para melhorar a tolerância gástrica.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Ritonavir é um dos mais potentes inibidores conhecidos da via do citocromo CYP3A4. Checar rigorosamente a conciliação medicamentosa antes do início do uso para evitar interações potencialmente fatais (ex: com amiodarona, sinvastatina, midazolam oral).",
      "Administrar obrigatoriamente junto a uma refeição para otimizar absorção e atenuar a irritação gastrointestinal.",
      "Orientar o paciente que a parestesia ao redor da boca e o gosto alterado são efeitos secundários comuns.",
      "Monitorar perfil lipídico e glicemia capilar regularmente."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": true,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Norvir (AbbVie) e Manual de Interações Medicamentosas de Antirretrovirais",
    "fontesClinicas": {
      "indicacao": "Bula Norvir",
      "dose": "DailyMed/NIH - Ritonavir",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 1200,
      "observacao": "Utilizado principalmente como booster (100mg/dia). Como antiviral, dose máxima de 600mg a cada 12h. Monitorar interações medicamentosas graves."
    }
  },
  {
    "id": "enalapril",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Enalapril",
    "nomesComerciais": [
      "Renitec",
      "Enalabal",
      "Pressotec"
    ],
    "indicacaoResumo": "Inibidor da ECA indicado para hipertensão arterial, insuficiência cardíaca congestiva e disfunção ventricular esquerda.",
    "efeitosAdversosPrincipais": [
      "Tosse seca e persistente",
      "Hipercalemia",
      "Angioedema (edema de face/língua)",
      "Hipotensão",
      "Insuficiência renal aguda"
    ],
    "doseUsualReferencia": "VO: 5 mg a 40 mg uma ou duas vezes ao dia. Iniciar com doses baixas em pacientes em uso de diuréticos.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar independente das refeições.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Checar a PA antes da administração. Risco de hipotensão importante na primeira dose.",
      "Monitorar a ocorrência de tosse seca e persistente (motivo comum de troca de medicação).",
      "Monitorar potássio sérico (risco de hipercalemia) e creatinina sérica.",
      "ALERTA: Diante de edema de face, lábios ou língua (angioedema), suspender a medicação imediatamente e notificar o médico (risco de obstrução de vias aéreas)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Renitec (MSD) e diretrizes da SBC",
    "fontesClinicas": {
      "indicacao": "Bula Renitec",
      "dose": "Diretrizes da Sociedade Brasileira de Cardiologia",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.08,
      "maxMgKg": 0.58,
      "maxDiariaMg": 40,
      "observacao": "Dose inicial pediátrica: 0,08 mg/kg/dia. Em adultos, dose máxima de 40 mg/dia. Monitorar função renal e potássio sérico. Contraindicado na gravidez."
    }
  },
  {
    "id": "valsartana",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Valsartana",
    "nomesComerciais": [
      "Diovan",
      "Valsartana"
    ],
    "indicacaoResumo": "Bloqueador dos receptores de angiotensina II (BRA) indicado para hipertensão, insuficiência cardíaca e pós-infarto do miocárdio.",
    "efeitosAdversosPrincipais": [
      "Hipotensão e tontura",
      "Hipercalemia",
      "Disfunção renal",
      "Fadiga",
      "Cefaleia"
    ],
    "doseUsualReferencia": "VO: 80 mg a 320 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente no mesmo horário todos os dias.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar PA e FC regularmente.",
      "Controlar eletrólitos (potássio) e função renal, especialmente em nefropatas ou idosos.",
      "Orientar o paciente a levantar-se devagar da cama ou cadeira para evitar hipotensão ortostática.",
      "Contraindicado na gestação devido ao risco de toxicidade fetal grave."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Diovan (Novartis) e FDA guidelines",
    "fontesClinicas": {
      "indicacao": "Bula Diovan",
      "dose": "DailyMed/NIH - Valsartan",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 320,
      "observacao": "Dose máxima diária de 320 mg. Monitorar pressão arterial e função renal. Contraindicado na gravidez (risco fetal)."
    }
  },
  {
    "id": "anlodipino",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Anlodipino",
    "nomesComerciais": [
      "Norvasc",
      "Pressat",
      "Cordarex"
    ],
    "indicacaoResumo": "Bloqueador de canais de cálcio di-hidropiridínico indicado para hipertensão arterial e angina pectoris.",
    "efeitosAdversosPrincipais": [
      "Edema periférico de membros inferiores",
      "Cefaleia e tontura",
      "Rubor facial",
      "Palpitações",
      "Fadiga"
    ],
    "doseUsualReferencia": "VO: 5 mg a 10 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser administrado independente de alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar a ocorrência de edema maleolar (tornozelo), que é um efeito colateral vasodilatador comum que gera queixas frequentes.",
      "Avaliar a PA e a FC antes da administração.",
      "Orientar o paciente a relatar palpitações ou dores de cabeça constantes.",
      "Em idosos, iniciar com doses menores (geralmente 2,5 mg) devido ao risco de hipotensão severa."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Norvasc (Pfizer) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Norvasc",
      "dose": "DailyMed/NIH - Amlodipine besylate",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose usual pediátrica: 0,1 mg/kg/dia (máx 5mg). Em adultos, dose máxima de 10mg/dia. Monitorar pressão arterial e sinais de hipotensão."
    }
  },
  {
    "id": "nifedipino",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Nifedipino",
    "nomesComerciais": [
      "Adalat Retard",
      "Adalat Oros",
      "Nifedipress"
    ],
    "indicacaoResumo": "Bloqueador de canais de cálcio indicado para hipertensão arterial e controle de angina.",
    "efeitosAdversosPrincipais": [
      "Hipotensão profunda",
      "Taquicardia reflexa",
      "Cefaleia e tontura",
      "Edema periférico",
      "Rubor facial"
    ],
    "doseUsualReferencia": "Hipertensão: 10 mg a 60 mg ao dia de formas de liberação prolongada (Retard/Oros).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Não partir ou mastigar os comprimidos de liberação prolongada (Retard/Oros).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: NUNCA administrar nifedipino de liberação rápida (cápsula gelatinosa) por via sublingual ou oral para tratamento de crises hipertensivas de emergência. A prática está proscrita devido ao risco de queda abrupta e descontrolada da PA, podendo causar acidente vascular cerebral (AVC) isquêmico, infarto agudo do miocárdio ou morte.",
      "Garantir que comprimidos de liberação controlada (Oros, Retard) sejam deglutidos inteiros. Não macerar ou triturar.",
      "Monitorar a pressão arterial estreitamente.",
      "Orientar o paciente que a casca inerte do comprimido de Adalat Oros pode aparecer inteira nas fezes (não interfere no efeito)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Crise Hipertensiva SBC e Bula Adalat (Bayer)",
    "fontesClinicas": {
      "indicacao": "Bula Adalat",
      "dose": "Consensos da Sociedade Brasileira de Cardiologia",
      "vias": "Bula profissional",
      "altoRisco": "Alerta de Segurança ISMP e OMS sobre Uso Sublingual de Nifedipino"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 120,
      "observacao": "Uso pediátrico off-label. Em adultos, dose máxima de 120mg/dia. Não partir comprimidos de liberação prolongada. Risco de hipotensão severa."
    }
  },
  {
    "id": "atenolol",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Atenolol",
    "nomesComerciais": [
      "Atenol",
      "Angipress",
      "Atenolol"
    ],
    "indicacaoResumo": "Beta-bloqueador seletivo beta-1 indicado para controle de hipertensão arterial, angina pectoris e profilaxia pós-infarto do miocárdio.",
    "efeitosAdversosPrincipais": [
      "Bradicardia importante",
      "Hipotensão",
      "Fadiga extrema",
      "Extremidades frias",
      "Broncoespasmo (embora raro, pode ocorrer)"
    ],
    "doseUsualReferencia": "VO: 25 mg a 100 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar preferencialmente antes das refeições.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Sempre checar a Frequência Cardíaca (FC) e a Pressão Arterial antes de administrar. Via de regra, NÃO administrar se FC < 50-60 bpm ou PAS < 90 mmHg (notificar o médico e registrar).",
      "Monitorar ativamente sintomas de fadiga extrema ou tontura devido à redução do débito cardíaco.",
      "Cuidado em pacientes asmáticos ou com DPOC (risco de broncoespasmo, embora atenolol seja cardiosseletivo).",
      "Não suspender o uso abruptamente (risco de crise adrenérgica com taquiarritmias e hipertensão de rebote)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Atenol (AstraZeneca) e Diretrizes SBC",
    "fontesClinicas": {
      "indicacao": "Bula Atenol",
      "dose": "DailyMed/NIH - Atenolol tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Dose usual de 25-100mg/dia. Contraindicado em bradicardia, bloqueio AV de 2º ou 3º grau e choque cardiogênico. Monitorar frequência cardíaca."
    }
  },
  {
    "id": "metoprolol",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Metoprolol",
    "nomesComerciais": [
      "Seloken",
      "Selozok",
      "Lopressor"
    ],
    "indicacaoResumo": "Beta-bloqueador seletivo beta-1 indicado para hipertensão, angina, arritmias cardíacas (taquicardia supraventricular) e insuficiência cardíaca congestiva.",
    "efeitosAdversosPrincipais": [
      "Bradicardia severa",
      "Hipotensão",
      "Tontura postural",
      "Fadiga",
      "Disfunção erétil"
    ],
    "doseUsualReferencia": "VO (Succinato - liberação lenta): 25 mg a 200 mg uma vez ao dia. VO (Tartarato - liberação rápida): 50 mg a 100 mg duas vezes ao dia. EV (Arritmias): 5 mg injetados em 1-2 minutos, podendo repetir a cada 5 min (máx. 15 mg).",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Selozok (succinato) não deve ser mastigado ou triturado, mas pode ser partido se houver sulco. EV: Administrar a solução injetável pura (1 mg/mL) lentamente.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5% para infusão diluída se necessário, mas geralmente administrado EV direto puro, de forma lenta.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar continuamente ECG, PA e FC durante a administração EV direta. Interromper imediatamente a injeção se houver bradicardia excessiva ou bloqueio cardíaco.",
      "Avaliar FC antes de qualquer dose oral (reter se FC < 55-60 bpm ou conforme protocolo do setor).",
      "Distinguir o sal de succinato (liberação controlada, dose única diária) do tartarato (liberação rápida, doses fracionadas).",
      "Atenção ao risco de quedas em pacientes idosos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Selozok (AstraZeneca) e Diretrizes ACLS para bloqueadores beta EV",
    "fontesClinicas": {
      "indicacao": "Bula Seloken / Selozok",
      "dose": "ACLS Guidelines / Stanford Guide",
      "vias": "Bula profissional",
      "diluicao": "ASHP Guide to Injectable Drugs"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 400,
      "observacao": "Dose máxima diária de 400mg (succinato). Em uso EV, monitorar FC e PA. Evitar infusão rápida para prevenir hipotensão e bradicardia severa."
    }
  },
  {
    "id": "carvedilol",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Carvedilol",
    "nomesComerciais": [
      "Coreg",
      "Cardilol",
      "Divulol"
    ],
    "indicacaoResumo": "Beta-bloqueador não seletivo com atividade alfa-1 bloqueadora associada, indicado para hipertensão e insuficiência cardíaca congestiva estável.",
    "efeitosAdversosPrincipais": [
      "Tontura importante",
      "Hipotensão postural / ortostática",
      "Bradicardia",
      "Piora temporária da insuficiência cardíaca no início do uso",
      "Glicemia alterada"
    ],
    "doseUsualReferencia": "VO: 3,125 mg a 50 mg a cada 12 horas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Deve ser administrado obrigatoriamente junto com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE ADMINISTRAÇÃO: Administrar carvedilol sempre junto com as refeições. Isso retarda a taxa de absorção e reduz significativamente o risco de hipotensão ortostática (tontura e desmaio ao levantar).",
      "Acompanhar a pesagem diária e sinais de congestão pulmonar ou edema periférico no início do tratamento (beta-bloqueadores podem reter líquidos temporariamente).",
      "Avaliar PA e FC antes da dose (não administrar se bradicardia excessiva).",
      "Atenção à monitoração de glicemia em diabéticos (bloqueadores beta podem mascarar sinais de hipoglicemia, como taquicardia)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Coreg (Roche) e Consensos de Insuficiência Cardíaca DEIC/SBC",
    "fontesClinicas": {
      "indicacao": "Bula Coreg (carvedilol)",
      "dose": "Diretrizes SBC - ICC",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Dose máxima diária de 50mg a 100mg, dependendo da indicação. Iniciar com doses baixas e titular gradualmente para evitar hipotensão e bradicardia."
    }
  },
  {
    "id": "propranolol",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Propranolol",
    "nomesComerciais": [
      "Inderal",
      "Propranol",
      "Propranolol"
    ],
    "indicacaoResumo": "Beta-bloqueador não seletivo para hipertensão, controle de tremores essenciais, taquiarritmias, prevenção de enxaqueca e varizes esofágicas.",
    "efeitosAdversosPrincipais": [
      "Broncoespasmo severo (em suscetíveis)",
      "Bradicardia",
      "Extremidades frias",
      "Distúrbios do sono e pesadelos",
      "Fadiga"
    ],
    "doseUsualReferencia": "VO: 40 mg a 320 mg ao dia, fracionados em 2 a 3 doses. EV: 1 a 3 mg sob rigoroso monitoramento.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Administrar de preferência com estômago vazio. EV: Injetar 1 mg/minuto direto na veia, ou diluir em 50 mL de SF 0,9% ou SG 5% (infundir lentamente).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Contraindicado formalmente em pacientes com asma brônquica, DPOC ou histórico de broncoespasmo grave. Bloqueia receptores beta-2 pulmonares levando a bronconstrição severa.",
      "Checar FC e PA antes de administrar.",
      "Avaliar padrão respiratório e ausculta pulmonar (sibilos).",
      "Monitorar glicemia em diabéticos (bloqueia a resposta adrenérgica à hipoglicemia)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Inderal (AstraZeneca) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Inderal",
      "dose": "DailyMed/NIH - Propranolol hydrochloride",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.25,
      "maxMgKg": 1,
      "maxDiariaMg": 320,
      "observacao": "Dose pediátrica usual: 0,25-1 mg/kg/dose. EV: administrar lentamente (1mg/min) sob monitorização cardíaca contínua. Contraindicado em asma/bradicardia."
    }
  },
  {
    "id": "hidralazina",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Hidralazina",
    "nomesComerciais": [
      "Apresolina",
      "Hidralazina"
    ],
    "indicacaoResumo": "Vasodilatador periférico direto indicado para hipertensão grave (incluindo pré-eclâmpsia gestacional) e insuficiência cardíaca (associada a nitratos).",
    "efeitosAdversosPrincipais": [
      "Taquicardia reflexa importante",
      "Cefaleia intensa",
      "Retenção hídrica",
      "Síndrome lúpus-símile (uso crônico)",
      "Palpitações e angina"
    ],
    "doseUsualReferencia": "VO: 25 mg a 200 mg/dia fracionados. EV: 5 mg a 20 mg injetados lentamente a cada 4-6 horas se necessário.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar com ou sem alimentos. EV Direto: Reconstituir a ampola de 20 mg/mL e administrar lentamente em no mínimo 1 minuto para reduzir risco de hipotensão abrupta e taquicardia reflexa.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "EV Direto sem diluir é aceitável desde que muito lento. Se diluído, usar apenas SF 0,9% e infundir imediatamente. Incompatível com Soro Glicosado (reage quimicamente e degrada a hidralazina).",
    "cuidadosRapidosEnfermagem": [
      "Monitorar continuamente a Pressão Arterial e a Frequência Cardíaca (risco alto de taquicardia reflexa grave e hipotensão severa na via EV).",
      "Não diluir em Soro Glicosado. A glicose desestabiliza quimicamente o fármaco.",
      "A cefaleia e palpitações são queixas comuns devido à vasodilatação rápida - orientar o paciente.",
      "Usar com cautela em portadores de coronariopatia (taquicardia pode precipitar isquemia/angina)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Apresolina (Novartis) e Diretrizes de Hipertensão Gestacional",
    "fontesClinicas": {
      "indicacao": "Bula Apresolina",
      "dose": "DailyMed/NIH - Hydralazine injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide (Estabilidade em SF 0.9% / Restrição de SG)"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.5,
      "maxDiariaMg": 300,
      "observacao": "Dose EV: 0,1-0,5 mg/kg/dose. VO: 25-200mg/dia. Risco de hipotensão grave e taquicardia reflexa; administrar EV lentamente."
    }
  },
  {
    "id": "metildopa",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Metildopa",
    "nomesComerciais": [
      "Aldomet",
      "Metildopa"
    ],
    "indicacaoResumo": "Agonista alfa-2 de ação central indicado principalmente para hipertensão na gravidez (pré-eclâmpsia crônica).",
    "efeitosAdversosPrincipais": [
      "Sonolência e sedação (frequentes no início)",
      "Hipotensão ortostática",
      "Anemia hemolítica autoimune",
      "Hepatotoxicidade",
      "Xerostomia (boca seca)"
    ],
    "doseUsualReferencia": "VO: 250 mg a 2 g ao dia, divididos em 2 a 4 tomadas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente à noite para diminuir impacto da sonolência.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Medicamento de escolha na hipertensão gestacional por ser seguro para o feto.",
      "Monitorar hemograma completo e teste de Coombs direto (risco de anemia hemolítica autoimune).",
      "Avaliar e notificar sinais de icterícia ou alteração nas transaminases (risco de hepatite por metildopa).",
      "Orientar a paciente sobre o risco de sonolência e tonturas nos primeiros dias de uso."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Aldomet (Aspen) e Diretrizes Febrasgo de Hipertensão na Gestação",
    "fontesClinicas": {
      "indicacao": "Bula Aldomet",
      "dose": "Manual Febrasgo",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 2000,
      "observacao": "Dose máxima diária de 2g. Em pediatria, a dose usual é de 10 a 40 mg/kg/dia, divididos em 2 a 4 tomadas. Monitorar função hepática e PA."
    }
  },
  {
    "id": "clonidina",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Clonidina",
    "nomesComerciais": [
      "Atensina",
      "Clonidin"
    ],
    "indicacaoResumo": "Agonista alfa-2 de ação central para crises hipertensivas, adjuvante em analgesia espinhal, tratamento de abstinência de opioides e TDAH.",
    "efeitosAdversosPrincipais": [
      "Boca seca (xerostomia)",
      "Sedação profunda e sonolência",
      "Bradicardia",
      "Hipertensão de rebote (se suspensa abruptamente)",
      "Hipotensão postural"
    ],
    "doseUsualReferencia": "VO: 0,075 mg a 0,3 mg duas a três vezes ao dia. EV/Espinhal: doses ajustadas por protocolo de dor/anestesia.",
    "viasAdministracao": [
      "VO",
      "EV",
      "Espinhal"
    ],
    "preparoDiluicao": "VO: Comprimido administrado com água. EV: Diluir 1 ampola (0,15 mg/mL) em 10 a 20 mL de SF 0,9% e administrar lentamente (10-15 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Nunca suspender a clonidina abruptamente. A interrupção rápida provoca crise hipertensiva de rebote grave, taquicardia e agitação psicomotora devido ao excesso de catecolaminas livres.",
      "Monitorar rigorosamente PA e FC (risco de hipotensão e bradicardia severas, principalmente na via EV).",
      "Auxiliar o paciente nas atividades básicas pelo risco de sedação e tontura (queda).",
      "Orientar medidas para aliviar a boca seca (ingestão de pequenos goles de água, balas sem açúcar)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Atensina (Boehringer Ingelheim) e Diretrizes de Dor/Sedação",
    "fontesClinicas": {
      "indicacao": "Bula Atensina",
      "dose": "DailyMed/NIH - Clonidine",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição de Sedativos e Analgésicos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.001,
      "maxMgKg": 0.005,
      "maxDiariaMg": 2.4,
      "observacao": "Dose pediátrica TDAH: 5-25mcg/kg/dia. Em adultos, monitorar hipotensão e bradicardia. Evitar interrupção abrupta para prevenir hipertensão rebote."
    }
  },
  {
    "id": "ramipril",
    "grupo": "Anti-hipertensivos",
    "nomeFarmaco": "Ramipril",
    "nomesComerciais": [
      "Triatec",
      "Ramipril"
    ],
    "indicacaoResumo": "Inibidor da ECA indicado para hipertensão, prevenção cardiovascular em pacientes de risco e nefropatia diabética.",
    "efeitosAdversosPrincipais": [
      "Tosse seca irritativa",
      "Hipotensão",
      "Hipercalemia",
      "Angioedema",
      "Disfunção renal"
    ],
    "doseUsualReferencia": "VO: 2,5 mg a 10 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser engolido inteiro com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Checar a PA antes da dose diária.",
      "Monitorar eletrólitos (potássio) e função renal periodicamente.",
      "Monitorar queixas de tosse seca ou reações de hipersensibilidade de pele.",
      "Contraindicado na gestação."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Triatec (Sanofi-Aventis) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Triatec",
      "dose": "DailyMed/NIH - Ramipril",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose máxima diária de 10mg. Monitorar função renal e potássio sérico. Contraindicado na gravidez e em casos de estenose de artéria renal."
    }
  },
  {
    "id": "hidroclorotiazida",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Hidroclorotiazida",
    "nomesComerciais": [
      "Clorana",
      "Hidroton",
      "Hidroclorotiazida"
    ],
    "indicacaoResumo": "Diurético tiazídico indicado para tratamento de hipertensão arterial e controle de edema (IC, cirrose hepática ou disfunção renal).",
    "efeitosAdversosPrincipais": [
      "Hipokalemia (baixa de potássio)",
      "Hiponatremia (baixa de sódio)",
      "Hiperuricemia (aumento de ácido úrico/crise de gota)",
      "Hiperglicemia e dislipidemia",
      "Desidratação e cãibras"
    ],
    "doseUsualReferencia": "VO: 12,5 mg a 50 mg uma vez ao dia (pela manhã). Doses maiores de 50 mg aumentam efeitos colaterais sem ganho de eficácia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar pela manhã para evitar noctúria (despertar noturno para urinar).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente a tomar o diurético preferencialmente pela manhã para não atrapalhar o sono com idas ao banheiro.",
      "Monitorar rigorosamente eletrólitos séricos (sódio e potássio) e atentar para sinais de hipokalemia (fraqueza, cãibras musculares, arritmia).",
      "Monitorar a pressão arterial (risco de hipotensão ortostática).",
      "Em diabéticos, realizar monitoração frequente de glicemia capilar (tiazídicos reduzem tolerância à glicose)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Clorana (Sanofi) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Clorana",
      "dose": "DailyMed/NIH - Hydrochlorothiazide tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.2,
      "maxMgKg": 1,
      "maxDiariaMg": 50,
      "observacao": "Dose pediátrica usual: 1-2 mg/kg/dia. Em adultos, não exceder 50mg/dia; doses superiores não aumentam a eficácia anti-hipertensiva."
    }
  },
  {
    "id": "espironolactona",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Espironolactona",
    "nomesComerciais": [
      "Aldactone",
      "Spirolon",
      "Espironolactona"
    ],
    "indicacaoResumo": "Diurético poupador de potássio (antagonista da aldosterona) para insuficiência cardíaca congestiva, hipertensão essencial, ascite cirrótica e hiperaldosteronismo.",
    "efeitosAdversosPrincipais": [
      "Hipercalemia (potássio elevado)",
      "Ginecomastia e dor mamária (uso crônico)",
      "Disfunção erétil e irregularidades menstruais",
      "Desidratação",
      "Cãibras"
    ],
    "doseUsualReferencia": "VO: 25 mg a 100 mg uma vez ao dia. Casos graves de ascite: até 400 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar preferencialmente com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar rigorosamente o potássio sérico. Risco elevado de hipercalemia, especialmente se associada a IECAs ou em doentes renais.",
      "Orientar o paciente a não utilizar substitutos de sal que contenham potássio ou suplementos de potássio sem orientação médica.",
      "Avaliar a presença de dor mamária ou ginecomastia (aumento das mamas nos homens - efeito hormonal comum, geralmente reversível).",
      "Monitorar a pressão arterial e a ocorrência de cãibras musculares."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Aldactone (Pfizer) e diretrizes SBC sobre ICC",
    "fontesClinicas": {
      "indicacao": "Bula Aldactone",
      "dose": "DailyMed/NIH - Spironolactone",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 3.3,
      "maxDiariaMg": 400,
      "observacao": "Monitorar potássio sérico e função renal. Dose pediátrica usual: 1-3,3 mg/kg/dia. Em adultos, dose máxima de 400 mg/dia para ascite grave."
    }
  },
  {
    "id": "manitol",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Manitol",
    "nomesComerciais": [
      "Manitol 20%",
      "Osmotrol"
    ],
    "indicacaoResumo": "Diurético osmótico indicado para redução da pressão intracraniana (edema cerebral), redução de pressão intraocular (glaucoma) e indução de diurese.",
    "efeitosAdversosPrincipais": [
      "Expansão volêmica transitória rápida (risco de edema agudo de pulmão e IC)",
      "Desidratação e desequilíbrio eletrolítico severo",
      "Cristalização da solução (em temperatura ambiente)",
      "Dor local e tromboflebite"
    ],
    "doseUsualReferencia": "Adultos: 0,25 a 1,5 g/kg EV infundidos em 20 a 60 minutos.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "EV: Apresentação a 20% pronta para uso. Infundir estritamente utilizando equipo com filtro de partículas em linha.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "NUNCA misturar com sangue total ou derivados. O manitol a 20% tende a cristalizar em temperaturas frias ou ambiente. Se houver cristais visíveis, aquecer o frasco em banho-maria (60-80°C) até a dissolução completa e deixar esfriar até a temperatura corporal antes de administrar.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Utilizar obrigatoriamente EQUIPO COM FILTRO em linha (0,22 ou 5 micra) para a infusão do manitol 20%. Isso previne a infusão acidental de microcristais invisíveis na veia do paciente.",
      "Inspecionar visualmente a solução à procura de cristais antes de pendurar o frasco. Se presentes, realizar o aquecimento e redissolução completos.",
      "Monitorar ativamente ausculta pulmonar (estertores), dispneia e saturação de O2 (o manitol retira água dos tecidos para o sangue, gerando risco iminente de sobrecarga circulatória e edema agudo de pulmão).",
      "Instalar sonda vesical de demora para controle rigoroso do débito urinário horário se indicado.",
      "Controlar eletrólitos e osmolaridade sérica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "gotejamento",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Terapia Intensiva (PIC/Neurointensivismo) e Bula Manitol 20% JP Farma",
    "fontesClinicas": {
      "indicacao": "Bula Manitol 20% (Fresenius Kabi / JP Farma)",
      "dose": "Guidelines Brain Trauma Foundation (Redução de PIC)",
      "vias": "Bula profissional",
      "diluicao": "Instruções de aquecimento de cristais e uso de filtros de infusão"
    },
    "faixaDoseSegura": {
      "minMgKg": 250,
      "maxMgKg": 1500,
      "observacao": "Administrar via EV em 20-60 min. Monitorar osmolaridade sérica e função renal. Risco de desequilíbrio hidroeletrolítico e insuficiência cardíaca."
    }
  },
  {
    "id": "bumetanida",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Bumetanida",
    "nomesComerciais": [
      "Burinax",
      "Bumetanida"
    ],
    "indicacaoResumo": "Diurético de alça altamente potente para tratamento de edema associado a insuficiência cardíaca congestiva, cirrose ou doença renal.",
    "efeitosAdversosPrincipais": [
      "Desidratação rápida",
      "Hipocalemia profunda e hiponatremia",
      "Ototoxicidade (especialmente em infusão EV rápida)",
      "Hipotensão",
      "Cãibras"
    ],
    "doseUsualReferencia": "VO: 0,5 mg a 2 mg uma vez ao dia. EV: 0,5 mg a 1 mg lentamente.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Administrar com alimentos. EV Direto: Injetar a solução lentamente em 1 a 2 minutos. Infusão EV: Diluir em 50 a 100 mL de SF 0,9% (infundir em 20-30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Evitar infusões rápidas em doses elevadas.",
    "cuidadosRapidosEnfermagem": [
      "Bumetanida é cerca de 40 vezes mais potente em peso do que a furosemida (1 mg de bumetanida equivale a cerca de 40 mg de furosemida). Evitar erros de dosagem.",
      "Controlar balanço hídrico rigoroso e peso diário.",
      "Monitorar potássio e sódio (alto risco de hipocalemia severa).",
      "Injetar EV lentamente para evitar reações de ototoxicidade ou tonturas."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Burinax (Gross) e DailyMed/NIH",
    "fontesClinicas": {
      "indicacao": "Bula Burinax",
      "dose": "DailyMed/NIH - Bumetanide injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Injetáveis ASHP"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose máxima diária de 10mg. Em administração EV, realizar injeção lenta (1-2 min) para evitar ototoxicidade. Monitorar eletrólitos e função renal."
    }
  },
  {
    "id": "clortalidona",
    "grupo": "Diuréticos",
    "nomeFarmaco": "Clortalidona",
    "nomesComerciais": [
      "Higroton",
      "Clortalidona"
    ],
    "indicacaoResumo": "Diurético tiazídico-símile de longa ação para tratamento de hipertensão essencial e edema.",
    "efeitosAdversosPrincipais": [
      "Hipokalemia e hiponatremia",
      "Hiperuricemia",
      "Tontura e hipotensão ortostática",
      "Fraqueza e fadiga"
    ],
    "doseUsualReferencia": "VO: 12,5 mg a 50 mg uma vez ao dia (pela manhã).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar pela manhã com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Clortalidona tem meia-vida ultralonga (até 60 horas), o que exige monitoramento de eletrólitos (potássio) prolongado.",
      "Orientar a ingestão pela manhã.",
      "Checar a PA regularmente.",
      "Orientar o paciente a relatar cãibras, fadiga intensa ou arritmias."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Higroton (Novartis) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Higroton",
      "dose": "DailyMed/NIH - Chlorthalidone",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 50,
      "observacao": "Administrar preferencialmente pela manhã para evitar noctúria. Monitorar eletrólitos (potássio, sódio) e função renal."
    }
  },
  {
    "id": "insulina-glargina",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina glargina",
    "nomesComerciais": [
      "Lantus",
      "Basaglar",
      "Toujeo"
    ],
    "indicacaoResumo": "Insulina humana análoga de ação basal ultralonga para controle do diabetes mellitus tipo 1 e 2.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia (sudorese, tremores, confusão)",
      "Lipodistrofia no local da aplicação",
      "Reações alérgicas locais",
      "Prurido e eritema"
    ],
    "doseUsualReferencia": "SC: Administrada uma vez ao dia, no mesmo horário diário. A dose é individualizada conforme glicemias capilares e prescrição.",
    "viasAdministracao": [
      "SC"
    ],
    "preparoDiluicao": "Subcutânea. NUNCA diluir ou misturar na mesma seringa com qualquer outra insulina ou solução (a acidez do veículo de glargina a mantém solúvel; ao misturar com soluções de pH neutro, ela precipita imediatamente de forma descontrolada).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "NUNCA administrar por via endovenosa. Uso estritamente subcutâneo.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA. Dupla checagem obrigatória da prescrição, dose em unidades (UI) e seringa adequada.",
      "NUNCA misturar a insulina glargina com outras insulinas (como a NPH ou regular) na mesma seringa. A mistura invalida o perfil de liberação lenta.",
      "Realizar rotação sistemática dos locais de aplicação subcutânea (abdômen, coxas, braços) para evitar lipodistrofia.",
      "Garantir que a insulina sob uso seja mantida em temperatura ambiente (até 30°C) por no máximo 28 dias. Frascos lacrados manter em geladeira (2-8°C).",
      "Monitorar ativamente sinais de hipoglicemia e orientar o manejo rápido (ingestão de carboidrato simples se consciente)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes Sociedade Brasileira de Diabetes (SBD) e Recomendações ISMP sobre Insulinas",
    "fontesClinicas": {
      "indicacao": "Bula Lantus (Sanofi)",
      "dose": "Consensos da SBD",
      "vias": "Bula profissional (Proibição EV)",
      "altoRisco": "ISMP - Medicamentos de Alta Vigilância / Insulinas"
    }
  },
  {
    "id": "insulina-lispro",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina lispro",
    "nomesComerciais": [
      "Humalog"
    ],
    "indicacaoResumo": "Insulina humana análoga de ação ultrarrápida (prandial) para controle do pico glicêmico pós-refeição.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia severa",
      "Lipodistrofia local",
      "Hipersensibilidade local"
    ],
    "doseUsualReferencia": "SC: Administrada até 15 minutos antes da refeição ou imediatamente após. Dose ajustada por contagem de carboidratos ou escala móvel.",
    "viasAdministracao": [
      "SC",
      "EV"
    ],
    "preparoDiluicao": "SC: Aplicação pura. EV: Em bomba de infusão contínua para controle intensivo (protocolo de CTI), pode ser diluída em SF 0,9% (geralmente 100 UI em 100 mL de SF para obter 1 UI/mL).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% via EV sob protocolo institucional de bomba de infusão contínua.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "ADMINISTRAÇÃO PRANDIAL: Garantir que a refeição esteja servida à frente do paciente antes de aplicar a insulina lispro SC. A ação inicia em 10 a 15 minutos; o atraso na refeição causa hipoglicemia aguda grave.",
      "Realizar rodízio de locais de aplicação.",
      "Monitorar glicemia capilar conforme prescrição (pré e pós-prandial)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes SBD e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Humalog (Eli Lilly)",
      "dose": "Protocolos de Diabetes prandial",
      "vias": "Bula profissional",
      "diluicao": "Guia ASHP e Protocolos de CTI de infusão de insulina",
      "altoRisco": "ISMP - Medicamentos de alta vigilância / Insulinas"
    }
  },
  {
    "id": "insulina-asparte",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Insulina asparte",
    "nomesComerciais": [
      "NovoRapid",
      "Fiasp"
    ],
    "indicacaoResumo": "Insulina humana análoga de ação ultrarrápida para controle glicêmico prandial.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia severa",
      "Lipodistrofia local",
      "Hipersensibilidade local"
    ],
    "doseUsualReferencia": "SC: Aplicar imediatamente antes (5-10 min) ou logo após o início das refeições. Doses individualizadas.",
    "viasAdministracao": [
      "SC",
      "EV"
    ],
    "preparoDiluicao": "SC: Aplicação direta. EV: Pode ser infundida em SF 0,9% sob monitoramento em bomba de infusão contínua em ambiente de terapia intensiva.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% via EV.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "Garantir ingesta imediata de alimentos pós-aplicação SC (início de ação em 10 min).",
      "Realizar rodízio de sítios de injeção SC.",
      "Tratar hipoglicemia com regra dos 15g de carboidratos rápidos se VO disponível."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula NovoRapid (Novo Nordisk) e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula NovoRapid",
      "dose": "Consensos da SBD",
      "vias": "Bula profissional",
      "altoRisco": "ISMP - Insulinas de alta vigilância"
    }
  },
  {
    "id": "metformina",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Metformina",
    "nomesComerciais": [
      "Glifage",
      "Glucoformin",
      "Diaformin"
    ],
    "indicacaoResumo": "Biguanida indicada para tratamento do diabetes mellitus tipo 2 (primeira escolha) e síndrome dos ovários policísticos.",
    "efeitosAdversosPrincipais": [
      "Desconforto gastrointestinal (diarreia, náuseas, flatulência - muito comuns)",
      "Gosto metálico na boca",
      "Acidose lática (rara, mas grave e com alta mortalidade)",
      "Deficiência de vitamina B12 (uso crônico)"
    ],
    "doseUsualReferencia": "VO: 500 mg a 2.550 mg ao dia, fracionados junto com as principais refeições.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar obrigatoriamente durante ou imediatamente após as refeições (reduz intolerância gastrointestinal).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: Suspender obrigatoriamente a metformina 48 horas ANTES de exames radiológicos que utilizem contraste iodado intravenoso ou de cirurgias de grande porte sob anestesia geral. Reiniciar apenas 48h após, se a função renal estiver normalizada (evita risco grave de acúmulo da droga e acidose lática fatal).",
      "Administrar sempre com alimentos para reduzir a diarreia e desconforto epigástrico (que causam alta taxa de abandono do tratamento).",
      "Monitorar creatinina e taxa de filtração glomerular (contraindicado se TFG < 30 mL/min).",
      "Observar sinais de acidose lática: fadiga inexplicada, dores musculares intensas, hiperventilação, hipotermia."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes SBD, Alertas ANVISA sobre contraste iodado e Bula Glifage (Merck)",
    "fontesClinicas": {
      "indicacao": "Bula Glifage",
      "dose": "Diretrizes de Diabetes SBD / ADA",
      "vias": "Bula profissional",
      "altoRisco": "Alerta de Segurança sobre Interações com Contrastes Iodados"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 2550,
      "observacao": "Administrar preferencialmente junto às refeições para reduzir efeitos gastrointestinais. Contraindicado em casos de insuficiência renal grave."
    }
  },
  {
    "id": "glibenclamida",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Glibenclamida",
    "nomesComerciais": [
      "Daonil",
      "Glibenclese"
    ],
    "indicacaoResumo": "Sulfonilureia de segunda geração indicada para controle do diabetes mellitus tipo 2.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia severa e prolongada",
      "Ganho de peso",
      "Náuseas",
      "Reações alérgicas cutâneas"
    ],
    "doseUsualReferencia": "VO: 2,5 mg a 20 mg ao dia, administrados em dose única (antes do café da manhã) ou dividida.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar imediatamente antes ou durante a primeira refeição principal (café da manhã).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Glibenclamida possui meia-vida biológica longa e alto risco de induzir hipoglicemia severa e persistente, especialmente em idosos e doentes renais. Evitar o uso nesta população (critérios de Beers).",
      "Garantir que o paciente faça uma refeição logo após tomar o medicamento.",
      "Monitorar rigorosamente episódios de suor frio, tremores, palpitação e confusão (sinais de hipoglicemia).",
      "Ensinar o paciente a reconhecer e redefinir episódios hipoglicêmicos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Critérios de Beers de Segurança em Geriatria e Bula Daonil (Sanofi)",
    "fontesClinicas": {
      "indicacao": "Bula Daonil",
      "dose": "Diretrizes SBD",
      "vias": "Bula profissional",
      "altoRisco": "American Geriatrics Society Beers Criteria - Inadequabilidade em idosos"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Uso restrito a adultos. Iniciar com dose baixa (2,5mg) devido ao risco de hipoglicemia grave. Não recomendado para uso pediátrico."
    }
  },
  {
    "id": "gliclazida",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Gliclazida",
    "nomesComerciais": [
      "Diamicron MR",
      "Gliclazida"
    ],
    "indicacaoResumo": "Sulfonilureia de ação prolongada indicada para o tratamento de diabetes mellitus tipo 2.",
    "efeitosAdversosPrincipais": [
      "Hipoglicemia",
      "Ganho de peso",
      "Distúrbios gastrointestinais leves",
      "Erupção cutânea"
    ],
    "doseUsualReferencia": "VO (Diamicron MR): 30 mg a 120 mg uma vez ao dia, junto ao café da manhã.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Comprimidos de Diamicron MR devem ser engolidos inteiros, sem mastigar ou partir.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Administrar obrigatoriamente junto ao café da manhã.",
      "Comprimidos de liberação modificada (MR) nunca devem ser triturados.",
      "Monitorar glicemia capilar rotineiramente.",
      "Orientar o paciente a carregar consigo uma fonte de açúcar rápido para o caso de episódios de hipoglicemia na rua."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Diamicron MR (Servier) e diretrizes SBD",
    "fontesClinicas": {
      "indicacao": "Bula Diamicron MR",
      "dose": "Manual SBD",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 120,
      "observacao": "Dose máxima diária de 120 mg. Administrar em dose única, preferencialmente junto ao café da manhã. Contraindicado em pediatria."
    }
  },
  {
    "id": "empagliflozina",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Empagliflozina",
    "nomesComerciais": [
      "Jardiance"
    ],
    "indicacaoResumo": "Inibidor do co-transportador sódio-glicose 2 (SGLT2) indicado para diabetes tipo 2, insuficiência cardíaca (ICFEr e ICFEp) e nefropatia crônica.",
    "efeitosAdversosPrincipais": [
      "Infecções geniturinárias (candidíase vulvovaginal/balanite)",
      "Poliúria e desidratação (hipotensão)",
      "Cetoacidose diabética euglicêmica (grave)",
      "Fascite necrotizante do períneo (Gangrena de Fournier - rara e grave)"
    ],
    "doseUsualReferencia": "VO: 10 mg a 25 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser administrado com ou sem alimentos, pela manhã.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente sobre higiene íntima rigorosa pós-micção para prevenir colonização fúngica (glicosúria induzida favorece proliferação de fungos genitais).",
      "Monitorar ativamente sintomas urinários (disúria, urgência) e prurido vaginal/peniano.",
      "ALERTA DE SEGURANÇA: Monitorar sinais de cetoacidose mesmo se a glicemia capilar estiver próxima do normal (cetoacidose euglicêmica): náuseas, vômitos, dor abdominal, dispneia por acidose.",
      "Monitorar pressão arterial (efeito diurético osmótico pode causar depleção volêmica)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Jardiance (Boehringer Ingelheim) e Alertas FDA / SBD",
    "fontesClinicas": {
      "indicacao": "Bula Jardiance",
      "dose": "DailyMed/NIH - Empagliflozin",
      "vias": "Bula profissional",
      "altoRisco": "FDA Safety Warning - Cetoacidose Euglicêmica e Gangrena de Fournier"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 25,
      "observacao": "Dose única diária. Não recomendado para menores de 18 anos. Ajustar dose conforme taxa de filtração glomerular (eTFG)."
    }
  },
  {
    "id": "dapagliflozina",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Dapagliflozina",
    "nomesComerciais": [
      "Forxiga"
    ],
    "indicacaoResumo": "Inibidor de SGLT2 indicado para diabetes mellitus tipo 2, insuficiência cardíaca e doença renal crônica.",
    "efeitosAdversosPrincipais": [
      "Infecções micóticas genitais",
      "Infecção do trato urinário",
      "Hipotensão ortostática / desidratação",
      "Cetoacidose euglicêmica"
    ],
    "doseUsualReferencia": "VO: 10 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar uma vez ao dia.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Recomendar excelente higiene genital.",
      "Monitorar função renal e volume urinário (risco de desidratação em idosos ou associado a diuréticos).",
      "Monitorar queixas de tonturas na mudança de decúbito.",
      "Orientar suspensão do medicamento em caso de internação para cirurgia de grande porte (risco de cetoacidose)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Forxiga (AstraZeneca) e diretrizes SBD",
    "fontesClinicas": {
      "indicacao": "Bula Forxiga",
      "dose": "DailyMed/NIH - Dapagliflozin",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose única diária de 10mg. Não recomendado para menores de 18 anos. Ajustar dose conforme taxa de filtração glomerular (TFG)."
    }
  },
  {
    "id": "semaglutida",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Semaglutida",
    "nomesComerciais": [
      "Ozempic",
      "Wegovy",
      "Rybelsus"
    ],
    "indicacaoResumo": "Agonista do receptor de GLP-1 para tratamento de diabetes tipo 2 e controle/redução de peso corporal crônico.",
    "efeitosAdversosPrincipais": [
      "Náuseas e vômitos intensos",
      "Diarreia ou constipação",
      "Pancreatite aguda (incomum, mas grave)",
      "Retardo no esvaziamento gástrico"
    ],
    "doseUsualReferencia": "SC: 0,25 mg a 2 mg uma vez por semana. VO (Rybelsus): 3 mg a 14 mg uma vez ao dia.",
    "viasAdministracao": [
      "SC",
      "VO"
    ],
    "preparoDiluicao": "SC: Caneta aplicadora pré-enchida pronta para uso (aplicação semanal no abdômen, coxa ou braço). VO: Tomar de estômago vazio ao acordar com no máximo 120 mL de água pura (esperar 30 min antes de comer/beber).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar a paciente a armazenar canetas de Ozempic/Wegovy não abertas sob refrigeração (2°C a 8°C). Após abertas, podem ficar em temp. ambiente por até 56 dias.",
      "ALERTA VO (Rybelsus): Ingerir em jejum, com no máximo meio copo de água, esperando 30 minutos inteiros antes de qualquer outro alimento, bebida ou medicamento para não neutralizar a absorção da droga.",
      "Monitorar dor abdominal aguda irradiada para as costas (risco de pancreatite aguda).",
      "Atenção ao retardo do esvaziamento gástrico durante indução de anestesia (risco de broncoaspiração em cirurgias - orientar jejum prolongado)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Ozempic/Rybelsus (Novo Nordisk) e Diretrizes da Sociedade de Anestesiologia (SBA) sobre esvaziamento gástrico",
    "fontesClinicas": {
      "indicacao": "Bula Ozempic",
      "dose": "DailyMed/NIH - Semaglutide injection/tablet",
      "vias": "Bula profissional",
      "altoRisco": "Alerta da Sociedade de Anestesiologia (SBA) sobre tempo de jejum para usuários de análogos de GLP-1"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 14,
      "observacao": "Semaglutida SC: dose semanal máx 2mg. VO: dose diária máx 14mg. Não indicado para menores de 18 anos. Ajuste gradual para evitar efeitos GI."
    }
  },
  {
    "id": "liraglutida",
    "grupo": "Antidiabéticos e insulinas",
    "nomeFarmaco": "Liraglutida",
    "nomesComerciais": [
      "Victoza",
      "Saxenda"
    ],
    "indicacaoResumo": "Agonista de receptor de GLP-1 indicado para o tratamento de diabetes mellitus tipo 2 e obesidade.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Vômitos e diarreia",
      "Hipoglicemia (se associado a sulfonilureias)",
      "Pancreatite"
    ],
    "doseUsualReferencia": "SC: 0,6 mg a 3,0 mg injetados subcutaneamente uma vez ao dia, a qualquer hora do dia.",
    "viasAdministracao": [
      "SC"
    ],
    "preparoDiluicao": "SC: Caneta aplicadora multi-doses pronta para aplicação subcutânea diária.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Canetas em uso podem ser mantidas sob refrigeração ou em temp. ambiente por até 30 dias.",
      "Monitorar dor abdominal intensa (avaliar pancreatite).",
      "Instruir sobre a técnica correta de aplicação SC e rotação de locais.",
      "Controlar a tolerância gastrointestinal do paciente no início da terapia."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Saxenda / Victoza (Novo Nordisk) e SBD",
    "fontesClinicas": {
      "indicacao": "Bula Saxenda",
      "dose": "Guidelines de controle de peso",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 3,
      "observacao": "Iniciar com 0,6 mg/dia para reduzir efeitos gastrointestinais. Titular semanalmente até a dose de manutenção de 3,0 mg/dia conforme tolerância."
    }
  },
  {
    "id": "rivaroxabana",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Rivaroxabana",
    "nomesComerciais": [
      "Xarelto",
      "Rivarox"
    ],
    "indicacaoResumo": "Anticoagulante oral direto inibidor do fator Xa indicado para prevenção e tratamento de trombose venosa profunda (TVP), embolia pulmonar (EP) e prevenção de AVC em portadores de fibrilação atrial.",
    "efeitosAdversosPrincipais": [
      "Hemorragias (gastrointestinal, urinária, hematomas)",
      "Anemia secundária a sangramento",
      "Tontura e cefaleia",
      "Elevação de transaminases"
    ],
    "doseUsualReferencia": "VO: 10 mg, 15 mg ou 20 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. ALERTA DE ADMINISTRAÇÃO: As doses de 15 mg e 20 mg devem ser obrigatoriamente ingeridas JUNTO com alimentos para garantir a absorção adequada. A dose de 10 mg pode ser tomada independente de alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "Administrar doses de 15 mg e 20 mg obrigatoriamente com comida para evitar subdosagem por má absorção.",
      "Monitorar ativamente sinais clínicos de sangramento ativo: gengivorragia, epistaxe, hematúria, melena, sangramento menstrual aumentado, presença de equimoses sem trauma.",
      "Não exige monitoramento de rotina de TP/TTPa (exames de coagulação comuns não refletem a eficácia).",
      "Contraindicado em insuficiência renal terminal (depuração de creatinina < 15 mL/min)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Anticoagulação SBC e Recomendações de Alta Vigilância ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Xarelto (Bayer)",
      "dose": "DailyMed/NIH - Rivaroxaban",
      "vias": "Bula profissional",
      "altoRisco": "ISMP - Anticoagulantes de alta vigilância"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Dose máxima diária de 20mg. Ajustar dose conforme clearance de creatinina. Contraindicado em insuficiência hepática grave (Child-Pugh B ou C)."
    }
  },
  {
    "id": "apixabana",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Apixabana",
    "nomesComerciais": [
      "Eliquis"
    ],
    "indicacaoResumo": "Anticoagulante oral direto inibidor do fator Xa indicado para prevenção de AVC em fibrilação atrial e tratamento de TVP e embolia pulmonar.",
    "efeitosAdversosPrincipais": [
      "Sangramentos graves",
      "Hematomas",
      "Náuseas",
      "Anemia"
    ],
    "doseUsualReferencia": "VO: 2,5 mg a 5 mg duas vezes ao dia (a cada 12 horas).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser ingerido com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "Monitorar rigorosamente queixas de sangramento ou dor abdominal súbita.",
      "Ajustar dose para 2,5 mg a cada 12h se o paciente apresentar pelo menos duas das seguintes características: idade ≥ 80 anos, peso ≤ 60 kg ou creatinina sérica ≥ 1,5 mg/dL.",
      "Interromper o uso 24h a 48h antes de procedimentos cirúrgicos programados conforme orientação médica/protocolo anestésico."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Eliquis (Bristol-Myers Squibb / Pfizer) e recomendações ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Eliquis",
      "dose": "DailyMed/NIH - Apixaban",
      "vias": "Bula profissional",
      "altoRisco": "ISMP - Anticoagulantes orais"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose padrão: 5mg 2x/dia. Reduzir para 2,5mg 2x/dia se peso ≤60kg, idade ≥80 anos ou creatinina ≥1,5mg/dL (critérios de ajuste de dose)."
    }
  },
  {
    "id": "clopidogrel",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Clopidogrel",
    "nomesComerciais": [
      "Plavix",
      "Iscover",
      "Clopidogrel"
    ],
    "indicacaoResumo": "Antiagregante plaquetário inibidor do receptor P2Y12 de ADP indicado para infarto agudo do miocárdio, AVC isquêmico recente e pós-angioplastia com stent.",
    "efeitosAdversosPrincipais": [
      "Sangramentos (epistaxe, gastrointestinal)",
      "Hematomas",
      "Púrpura trombocitopênica trombótica (PTT - rara)",
      "Dispepsia e diarreia"
    ],
    "doseUsualReferencia": "VO: 75 mg uma vez ao dia. Dose de ataque em síndrome coronariana aguda: 300 mg a 600 mg VO dose única.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar uma vez ao dia com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar ativamente sinais de sangramento cutâneo, gengival ou digestivo.",
      "ALERTA CIRÚRGICO: Certificar-se da suspensão do clopidogrel 5 a 7 dias antes de cirurgias programadas de grande porte para mitigar riscos de hemorragias intra/pós-operatórias severas.",
      "Evitar a administração concomitante de inibidores da bomba de prótons como o omeprazol (o omeprazol inibe a enzima CYP2C19 que ativa o clopidogrel, reduzindo sua eficácia antiplaquetária; preferir pantoprazol).",
      "Monitorar exames hematológicos (plaquetas)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Plavix (Sanofi) e Diretrizes da AHA/ACC sobre Antiagregação",
    "fontesClinicas": {
      "indicacao": "Bula Plavix",
      "dose": "DailyMed/NIH - Clopidogrel",
      "vias": "Bula profissional",
      "altoRisco": "Alerta FDA sobre Interação Clopidogrel e Omeprazol"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 600,
      "observacao": "Dose de manutenção usual: 75mg/dia. Dose de ataque (SCA): 300-600mg dose única. Uso pediátrico é off-label e requer ajuste rigoroso por especialista."
    }
  },
  {
    "id": "acido-acetilsalicilico-antiagregante",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Ácido acetilsalicílico antiagregante",
    "nomesComerciais": [
      "AAS Protect",
      "Somalgina",
      "Aspirina Prevent"
    ],
    "indicacaoResumo": "Antiagregante plaquetário de baixa dosagem indicado para prevenção secundária de infarto do miocárdio, AVC e angina.",
    "efeitosAdversosPrincipais": [
      "Epigastralgia e dispepsia",
      "Ulceração gástrica e sangramento digestivo",
      "Zumbido no ouvido (sinal de salicilismo em doses elevadas)",
      "Reações de hipersensibilidade (broncoespasmo)"
    ],
    "doseUsualReferencia": "VO: 100 mg a 300 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar obrigatoriamente após as refeições ou preferir formas com revestimento entérico.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir a administração logo após refeições para diminuir a agressão direta da mucosa gástrica pela acidez do fármaco.",
      "Orientar o paciente a não mastigar as apresentações revestidas (Aspirina Prevent/AAS Protect) para manter a proteção estomacal.",
      "Monitore ativamente queixas de melena, vômito borráceo ou dor epigástrica importante.",
      "Atenção ao risco aumentado de sangramento quando associado a outros anticoagulantes ou AINEs."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Aspirina Prevent (Bayer) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Aspirina Prevent",
      "dose": "Guidelines de Prevenção Cardiovascular da SBC",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 300,
      "observacao": "Uso pediátrico restrito (risco de Síndrome de Reye). Dose usual para antiagregação é de 100mg/dia. Não exceder 300mg/dia em adultos."
    }
  },
  {
    "id": "tenecteplase",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Tenecteplase",
    "nomesComerciais": [
      "Metalyse"
    ],
    "indicacaoResumo": "Trombolítico fibrino-seletivo indicado para tratamento trombolítico do infarto agudo do miocárdio (IAMCSST) na fase aguda.",
    "efeitosAdversosPrincipais": [
      "Hemorragias graves (cerebral, gastrointestinal, retroperitoneal)",
      "Arritmias de reperfusão (ritmo idioventricular acelerado, extrassístoles)",
      "Hipotensão",
      "Reações anafilactoides (raras)",
      "Epistaxe / Sangramento gengival"
    ],
    "doseUsualReferencia": "EV Bolus Único: Dose baseada no peso do paciente (de 30 a 50 mg). Exemplo: < 60 kg = 30 mg (6.000 U); ≥ 90 kg = 50 mg (10.000 U). Administrar o bolus em 5 a 10 segundos.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "DILUIÇÃO CRÍTICA. Reconstituir o frasco-ampola exclusivamente com a seringa pré-enchida de Água para Injeção fornecida pelo fabricante (misturar suavemente sem agitar para evitar formação de espuma). A solução final deve ser límpida e incolor. Administrar bolus puro.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Incompatível com Soro Fisiológico ou soluções salinas na diluição (usar apenas diluente do kit). Não misturar com nenhum outro fármaco na mesma linha de infusão.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "Antes da administração, certificar-se de ter obtido pelo menos dois acessos venosos periféricos calibrosos. Evitar punções arteriais, injeções IM e procedimentos invasivos pós-trombólise devido ao risco severo de hematoma e sangramento incontrolável.",
      "O bolus EV deve ser administrado rapidamente em 5 a 10 segundos. O equipo de infusão deve ser lavado com SF 0,9% antes e depois do bolus.",
      "Monitorar continuamente ECG: arritmias de reperfusão (taquicardia ventricular, RIVA) são comuns e indicam recanalização da artéria coronária.",
      "Monitorar nível de consciência e pupilas a cada 15 min (risco de acidente vascular cerebral hemorrágico).",
      "Manter o paciente em repouso absoluto no leito, sem movimentações bruscas nas primeiras 24 horas."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Metalyse (Boehringer Ingelheim), Protocolos de IAM do Ministério da Saúde e Recomendações ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Metalyse",
      "dose": "Tabela de dosagem por peso de Metalyse (Boehringer)",
      "vias": "Bula profissional",
      "diluicao": "Instruções de reconstituição do kit trombolítico",
      "altoRisco": "ISMP - Trombolíticos/Fibrinolíticos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 0.5,
      "maxDiariaMg": 50,
      "observacao": "Dose única baseada no peso (0,5 mg/kg). Máximo de 50 mg. Administrar em bolus único de 5 a 10 segundos. Risco elevado de hemorragia."
    }
  },
  {
    "id": "protamina",
    "grupo": "Anticoagulantes e antiagregantes",
    "nomeFarmaco": "Protamina",
    "nomesComerciais": [
      "Protamina",
      "Cloridrato de Protamina"
    ],
    "indicacaoResumo": "Antídoto específico para neutralização da atividade anticoagulante da Heparina não fracionada (HNF) em sangramentos ou pós-circulação extracorpórea (CEC).",
    "efeitosAdversosPrincipais": [
      "Hipotensão arterial severa e choque",
      "Bradicardia profunda",
      "Reações anafiláticas graves (especialmente em diabéticos que usam insulina NPH contendo protamina, ou alérgicos a peixe)",
      "Hipertensão pulmonar aguda"
    ],
    "doseUsualReferencia": "EV lento: 1 mg de protamina neutraliza aproximadamente 100 UI de Heparina não fracionada. Administrar dose baseada na quantidade de heparina infundida nas últimas horas (máx. 50 mg por dose).",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "EV Direto lento: Administrar a solução injetável pura (10 mg/mL) muito lentamente, a uma velocidade máxima de 5 mg por minuto (1 frasco de 50 mg infundir em no mínimo 10 minutos). Infusão: Diluir em 50 a 100 mL de SF 0,9%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. O preparo deve ser infundido imediatamente.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "ALERTA CRÍTICO: Administrar protamina de forma extremamente lenta (velocidade máxima de 5 mg/minuto). A infusão rápida induz liberação massiva de histamina com hipotensão grave irreversível, bradicardia e colapso circulatório.",
      "Ter obrigatoriamente adrenalina e suporte de reanimação à beira do leito antes de iniciar a infusão.",
      "Atenção redobrada em pacientes com alto risco de anafilaxia a protamina: diabéticos em uso crônico de insulina NPH (que contém protamina), homens vasectomizados (desenvolvem anticorpos contra esperma contendo protamina) e indivíduos com alergia a peixe.",
      "Monitorar continuamente a pressão arterial e a FC durante toda a infusão."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Cloridrato de Protamina (Roche), ASHP Guide e Práticas ISMP",
    "fontesClinicas": {
      "indicacao": "Bula do fabricante cloridrato de protamina",
      "dose": "ASHP Injectable Drug Guide / Diretrizes de Anticoagulação",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição e Cuidados Clínicos",
      "altoRisco": "ISMP - Antídotos críticos de alta vigilância"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 50,
      "observacao": "Dose baseada na heparina circulante (1mg:100UI). Infundir EV lento (máx 5mg/min) para evitar hipotensão grave, bradicardia e choque anafilático."
    }
  },
  {
    "id": "digoxina",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Digoxina",
    "nomesComerciais": [
      "Lanoxin",
      "Digoxina"
    ],
    "indicacaoResumo": "Glicosídeo cardíaco (inotrópico positivo e cronotrópico negativo) para tratamento da insuficiência cardíaca congestiva e controle da frequência cardíaca na fibrilação atrial.",
    "efeitosAdversosPrincipais": [
      "Intoxicação digitálica (náuseas, vômitos severos, anorexia, fadiga, visão amarelada/verde)",
      "Arritmias cardíacas (extrassístoles ventriculares frequentes, bloqueio atrioventricular)",
      "Bradicardia sinusal extrema",
      "Cefaleia e confusão em idosos"
    ],
    "doseUsualReferencia": "VO: 0,125 mg a 0,25 mg uma vez ao dia. EV (Digitalização rápida): doses fracionadas conforme protocolo de CTI.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar sempre no mesmo horário diário. EV: Diluir a ampola (0,25 mg/mL) em pelo menos 4 vezes o seu volume de Água para Injeção, SF 0,9% ou SG 5%. Injetar lentamente ao longo de pelo menos 5 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Soluções diluídas devem ser usadas imediatamente.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "AVALIAÇÃO PRÉ-ADMINISTRAÇÃO: Avaliar a Frequência Cardíaca apical por 1 minuto antes de aplicar. NÃO administrar se a FC estiver abaixo de 60 bpm no adulto (em crianças, reter se < 90 bpm, dependendo da idade e protocolo) e reportar ao médico.",
      "Monitorar estreitamente eletrólitos. A hipocalemia (potássio baixo) e hipomagnesemia aumentam drasticamente a sensibilidade miocárdica à digoxina, precipitando intoxicação digitálica grave mesmo com níveis terapêuticos de droga.",
      "Avaliar e notificar queixas de distúrbios visuais (halo amarelo ou verde ao redor de lâmpadas), diarreia, náuseas e vômitos novos - fortes indicativos de toxicidade.",
      "Monitorar níveis séricos de digoxina (faixa terapêutica estreita de 0,5 a 2,0 ng/mL)."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Lanoxin (GSK), Critérios de Beers e Práticas de Segurança do ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Lanoxin",
      "dose": "DailyMed/NIH - Digoxin tablet/injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide",
      "altoRisco": "ISMP - Medicamentos com estreito índice terapêutico"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 0.25,
      "observacao": "Janela terapêutica estreita. Monitorar níveis séricos (0,5-0,9 ng/mL). Risco de toxicidade digitalica. Ajustar dose em insuficiência renal."
    }
  },
  {
    "id": "isossorbida",
    "grupo": "Cardiovasculares e emergência",
    "nomeFarmaco": "Isossorbida",
    "nomesComerciais": [
      "Isordil",
      "Monocordil",
      "Isocord"
    ],
    "indicacaoResumo": "Vasodilatador nitrato indicado para tratamento e prevenção da angina de peito e no manejo de insuficiência cardíaca congestiva aguda.",
    "efeitosAdversosPrincipais": [
      "Cefaleia pulsátil intensa (muito comum)",
      "Hipotensão arterial e síncope",
      "Taquicardia reflexa",
      "Rubor de face e pescoço",
      "Tolerância ao nitrato (perda de efeito com uso contínuo)"
    ],
    "doseUsualReferencia": "VO (Monocordil): 10 mg a 40 mg duas a três vezes ao dia. SL (Dinitrato de Isossorbida - Isordil): 5 mg sublingual para alívio imediato da dor anginosa.",
    "viasAdministracao": [
      "VO",
      "SL",
      "EV"
    ],
    "preparoDiluicao": "SL: Colocar o comprimido embaixo da língua e deixar dissolver completamente sem deglutir a saliva imediatamente. EV: Diluir Monocordil injetável em SF 0,9% ou SG 5% e infundir em bomba de infusão contínua com monitoramento.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Infusões EV prolongadas exigem equipos de polietileno/vidro para evitar adsorção no PVC, embora o PVC seja comumente usado na emergência por curtos períodos.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: Investigar ativamente se o paciente fez uso de inibidores da fosfodiesterase-5 (como sildenafila nas últimas 24h ou tadalafila nas últimas 48h). A associação de nitratos com estas drogas provoca vasodilatação severa e hipotensão profunda refratária com alto risco de óbito.",
      "Orientar o paciente que a dor de cabeça pulsátil é um efeito colateral comum e esperado no início do tratamento (vasodilatação meníngea), que tende a diminuir em poucos dias.",
      "Checar a PA antes da administração, especialmente na via sublingual ou EV (reter se hipotenso).",
      "Para evitar o desenvolvimento de tolerância (perda da eficácia), garantir o período livre de nitrato (geralmente 10-12 horas sem a medicação à noite, conforme prescrição)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Monocordil (Biolab) / Isordil (Sigma Pharma) e Consensos de Cardiologia da SBC",
    "fontesClinicas": {
      "indicacao": "Bula Monocordil / Isordil",
      "dose": "Diretrizes de Angina Instável da SBC",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 120,
      "observacao": "Dose máxima diária de 120mg (VO). Monitorar hipotensão severa. Contraindicado com inibidores da fosfodiesterase-5 (ex: sildenafila)."
    }
  },
  {
    "id": "fenoterol",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Fenoterol",
    "nomesComerciais": [
      "Berotec",
      "Fenoterol"
    ],
    "indicacaoResumo": "Broncodilatador beta-2 agonista indicado para tratamento de crise de asma, bronquite obstrutiva e espasmo brônquico.",
    "efeitosAdversosPrincipais": [
      "Taquicardia e palpitações",
      "Tremores musculares (principalmente nas mãos)",
      "Cefaleia",
      "Hipokalemia (em doses altas)",
      "Agitação e nervosismo"
    ],
    "doseUsualReferencia": "Inalação/Nebulização: 0,25 mg a 1 mg (5 a 20 gotas) diluídos em soro fisiológico por inalação. Repetir conforme indicação médica.",
    "viasAdministracao": [
      "Inalatória"
    ],
    "preparoDiluicao": "Inalação: Diluir o número de gotas prescrito em 3 mL a 5 mL de Soro Fisiológico 0,9% para nebulização.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Não usar água destilada para inalação (pode causar broncoespasmo reflexo).",
    "cuidadosRapidosEnfermagem": [
      "Monitorar a frequência cardíaca antes e após a inalação. Suspender ou espaçar se FC > 120-130 bpm ou se palpitações intensas.",
      "Orientar o paciente que tremores finos de extremidades (principalmente mãos) e palpitações são efeitos adversos comuns que tendem a melhorar após o término da inalação.",
      "Não administrar por via oral ou endovenosa a apresentação em gotas destinada a nebulização.",
      "Uso cuidadoso em cardiopatas, hipertensos ou hipertireóideos devido ao efeito beta-adrenérgico."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "nebulizacao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Berotec (Boehringer Ingelheim) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Berotec gotas",
      "dose": "Manual de Nebulização e Farmacologia Básica",
      "vias": "Bula profissional",
      "diluicao": "Recomendações de diluição em SF 0,9%"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.01,
      "maxMgKg": 0.05,
      "maxDiariaMg": 8,
      "observacao": "Dose pediátrica usual: 0,05 mg/kg/dose (máx 2,5mg/dose). Monitorar taquicardia, tremores e hipocalemia. Diluir em 3-4ml de soro fisiológico."
    }
  },
  {
    "id": "ipratropio",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Ipratrópio",
    "nomesComerciais": [
      "Atrovent",
      "Ipratrópio"
    ],
    "indicacaoResumo": "Anticolinérgico broncodilatador indicado para asma, DPOC e broncoespasmo.",
    "efeitosAdversosPrincipais": [
      "Boca seca (xerostomia)",
      "Tosse e irritação na garganta",
      "Cefaleia e tontura",
      "Retenção urinária (em idosos com HPB)",
      "Turvação visual se entrar em contato com os olhos"
    ],
    "doseUsualReferencia": "Inalação: 0,25 mg a 0,5 mg (10 a 20 gotas) diluídos em SF 0,9% até 3-4 vezes ao dia.",
    "viasAdministracao": [
      "Inalatória"
    ],
    "preparoDiluicao": "Inalação: Diluir o número de gotas prescrito em 3 mL a 4 mL de SF 0,9% para nebulização.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Pode ser misturado com fenoterol na mesma inalação conforme prescrição.",
    "cuidadosRapidosEnfermagem": [
      "Garantir o ajuste correto da máscara de inalação para evitar que o aerossol atinja os olhos do paciente (risco de midríase, visão turva e precipitação de glaucoma agudo de ângulo fechado).",
      "Monitorar eliminação urinária, especialmente em pacientes idosos com histórico de hiperplasia prostática benigna (risco de retenção urinária aguda).",
      "Orientar higiene oral após inalação para reduzir boca seca e sabor amargo.",
      "Avaliar padrão respiratório e ausculta pulmonar antes e após o procedimento."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "nebulizacao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Atrovent (Boehringer Ingelheim) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Atrovent gotas",
      "dose": "Diretrizes Globais para DPOC (GOLD)",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.05,
      "maxMgKg": 0.1,
      "maxDiariaMg": 2,
      "observacao": "Dose pediátrica usual: 0,05-0,1 mg/kg/dose. Dose máxima diária absoluta de 2mg. Diluir em 3-4ml de SF 0,9%. Monitorar sinais de toxicidade."
    }
  },
  {
    "id": "formoterol",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Formoterol",
    "nomesComerciais": [
      "Foradil",
      "Fluir",
      "Formoterol"
    ],
    "indicacaoResumo": "Broncodilatador de longa ação (LABA) indicado para profilaxia e tratamento da asma e DPOC.",
    "efeitosAdversosPrincipais": [
      "Palpitações e taquicardia",
      "Tremores finos",
      "Cefaleia",
      "Disfonia / rouquidão",
      "Cãibras musculares"
    ],
    "doseUsualReferencia": "Inalação (pó seco): 12 mcg a 24 mcg (1 a 2 cápsulas para inalação) duas vezes ao dia.",
    "viasAdministracao": [
      "Inalatória"
    ],
    "preparoDiluicao": "Uso inalatório exclusivo com inalador específico de pó seco. NUNCA engolir a cápsula (as cápsulas contêm pó inalatório).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Explicar detalhadamente ao paciente que as cápsulas de formoterol são exclusivas para uso inalatório por aparelho próprio. Não devem ser deglutidas (ingeridas por via oral).",
      "Orientar o paciente a realizar bochecho e gargarejo com água após o uso e cuspir, para prevenir irritação local e rouquidão.",
      "Instruir sobre a técnica correta de inalação: expirar profundamente, colocar o bocal nos lábios, inspirar de forma rápida e profunda, e prender a respiração por 10 segundos.",
      "Não utilizar para alívio imediato de uma crise asmática aguda severa (formoterol é terapia de manutenção)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Foradil (Novartis) e Diretrizes da SBPT de Asma",
    "fontesClinicas": {
      "indicacao": "Bula Foradil",
      "dose": "Diretrizes SBPT",
      "vias": "Bula inaladora",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 0.048,
      "observacao": "Dose máxima diária de 48 mcg (0,048 mg). O Formoterol não deve ser usado como medicação de resgate para sintomas agudos de asma."
    }
  },
  {
    "id": "budesonida",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Budesonida",
    "nomesComerciais": [
      "Pulmicort",
      "Noex",
      "Budesonida"
    ],
    "indicacaoResumo": "Corticoide inalatório indicado para tratamento preventivo da asma e rinite alérgica.",
    "efeitosAdversosPrincipais": [
      "Candidíase oral (sapinho)",
      "Disfonia / rouquidão",
      "Irritação na garganta e tosse reflexa",
      "Cefaleia",
      "Efeitos sistêmicos em uso prolongado de doses muito altas"
    ],
    "doseUsualReferencia": "Inalação/Nebulização: 0,25 mg a 2 mg ao dia. Rinite: 1 a 2 sprays nasais em cada narina ao dia.",
    "viasAdministracao": [
      "Inalatória",
      "Nasal"
    ],
    "preparoDiluicao": "Nebulização (flaconete de suspensão): Pronta para uso ou pode ser diluída em SF 0,9%. Spray nasal: Prontos para uso.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Agitar bem o flaconete de suspensão para inalação antes de abrir.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Orientar o paciente de forma enfática a escovar os dentes ou enxaguar a boca minuciosamente com água após cada inalação, cuspindo-a em seguida. Isso evita a deposição do corticoide na mucosa oral, prevenindo o aparecimento de candidíase orofaríngea (sapinho) e rouquidão.",
      "Garantir que a budesonida em suspensão (flaconetes) seja nebulizada preferencialmente em micronebulizadores pneumáticos (inaladores ultrassônicos não são recomendados para budesonida pois não aerossolizam a suspensão de forma eficaz).",
      "Explicar que o medicamento não é um broncodilatador de resgate e não alivia crises de falta de ar agudas de imediato."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Pulmicort (AstraZeneca) e SBPT",
    "fontesClinicas": {
      "indicacao": "Bula Pulmicort",
      "dose": "DailyMed/NIH - Budesonide inhalation suspension",
      "vias": "Bula profissional",
      "diluicao": "Guia de nebulizadores pneumáticos vs. ultrassônicos"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 2,
      "observacao": "Dose máxima diária de 2mg para nebulização. Ajustar para a menor dose eficaz. Monitorar crescimento em uso prolongado em pediatria."
    }
  },
  {
    "id": "beclometasona",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Beclometasona",
    "nomesComerciais": [
      "Clenil",
      "Beclort",
      "Beclometasona"
    ],
    "indicacaoResumo": "Corticoide inalatório indicado para profilaxia e manutenção da asma e DPOC.",
    "efeitosAdversosPrincipais": [
      "Candidíase oral",
      "Rouquidão e xerostomia",
      "Irritação de garganta",
      "Tosse reflexa"
    ],
    "doseUsualReferencia": "Inalação: 50 mcg a 500 mcg por spray/inalação, 2 a 4 vezes ao dia.",
    "viasAdministracao": [
      "Inalatória",
      "Nasal"
    ],
    "preparoDiluicao": "Aerossol/Pó: Uso inalatório direto por dispositivos. Flaconetes (Clenil A): Nebulizar puro ou associado a SF 0,9%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Flaconetes compatíveis com SF 0,9%.",
    "cuidadosRapidosEnfermagem": [
      "Garantir higiene oral (bochechar e cuspir) após cada dose.",
      "Orientar o uso correto de espaçadores se o paciente utilizar inalador spray dosimetrado (bombinha), melhorando a deposição pulmonar.",
      "Avaliar e notificar a ocorrência de placas brancas na língua ou bochechas (candidíase).",
      "Não suspender o uso sem indicação médica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Clenil (Chiesi) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Clenil",
      "dose": "Diretrizes SBPT",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 2,
      "observacao": "Dose máxima diária recomendada para adultos é de 2000 mcg (2 mg). Em pediatria, a dose deve ser ajustada conforme a gravidade da asma."
    }
  },
  {
    "id": "aminofilina",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Aminofilina",
    "nomesComerciais": [
      "Aminofilina",
      "Minofilin"
    ],
    "indicacaoResumo": "Broncodilatador xantínico indicado para asma brônquica crônica severa, DPOC e broncoespasmo.",
    "efeitosAdversosPrincipais": [
      "Arritmias graves (taquicardia ventricular, extrassístoles)",
      "Hipotensão profunda se infusão rápida",
      "Cefaleia e insônia",
      "Náuseas e vômitos refratários",
      "Convulsões (sinal de toxicidade severa)"
    ],
    "doseUsualReferencia": "Ataque EV: 5 a 6 mg/kg. Manutenção EV: 0,5 a 0,7 mg/kg/hora. VO: 100 mg a 200 mg a cada 12 ou 8 horas.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "EV Direto lento (situações raras): Muito lento (mínimo 20 min). Infusão EV (Preferencial): Diluir em 100 a 250 mL de SF 0,9% ou SG 5% e infundir em bomba de infusão contínua.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Incompatível com muitas drogas em Y (como ceftriaxona, ciprofloxacino, metilprednisolona).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: Droga com estreito índice terapêutico. A infusão EV rápida de aminofilina pode causar hipotensão severa imediata, arritmias ventriculares fatais e parada cardíaca. Infundir a dose de ataque em pelo menos 20 a 30 minutos e usar obrigatoriamente bomba de infusão para manutenção.",
      "Monitorar continuamente Frequência Cardíaca e Pressão Arterial durante infusão endovenosa.",
      "Atentar para sinais de intoxicação (náuseas/vômitos intensos, tremores importantes, irritabilidade, taquicardia persistente e convulsões). Monitorar aminofilinemia sérica se disponível.",
      "Evitar a ingestão de alimentos ricos em cafeína (café, chás, chocolate) pelo aumento de efeitos estimulantes."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "infusaoContinua",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Aminofilina (Teuto), Guideline de Emergências Cardíacas e ISMP",
    "fontesClinicas": {
      "indicacao": "Bula do medicamento aminofilina injetável",
      "dose": "DailyMed/NIH - Aminophylline injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Injetáveis ASHP",
      "altoRisco": "Alerta ISMP de Medicamentos com Estreita Faixa Terapêutica"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 6,
      "maxDiariaMg": 1200,
      "observacao": "Ataque EV deve ser infundido lentamente (20-30 min) para evitar arritmias e hipotensão. Monitorar níveis séricos (10-20 mcg/mL) devido à toxicidade."
    }
  },
  {
    "id": "acetilcisteina",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Acetilcisteína",
    "nomesComerciais": [
      "Fluimucil",
      "Airela",
      "Acetilcisteína"
    ],
    "indicacaoResumo": "Mucolítico para hipersecreção pulmonar e antídoto específico para intoxicação/superdosagem por paracetamol.",
    "efeitosAdversosPrincipais": [
      "Broncoespasmo (principalmente inalação)",
      "Reações anafilactoides (rubor facial, urticária, hipotensão na infusão EV)",
      "Odor sulfúrico característico (ovo podre)",
      "Náuseas e vômitos"
    ],
    "doseUsualReferencia": "Mucolítico VO/Inalação: 200 mg a 600 mg ao dia. Antídoto (EV): Protocolo de ataque de 150 mg/kg em 60 min, seguido de manutenção de 50 mg/kg em 4h e 100 mg/kg em 16h.",
    "viasAdministracao": [
      "VO",
      "EV",
      "Inalatória"
    ],
    "preparoDiluicao": "VO: Dissolver o envelope em meio copo de água. Inalação: Ampola pronta para uso ou diluída 1:1 com SF 0,9%. Antídoto EV: Diluir em SG 5% (ou SF 0,9%) conforme volumes específicos do protocolo de intoxicação.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Na via EV como antídoto, a diluição é volumosa e deve ser rigorosamente calculada.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Na infusão EV (protocolo de superdose de paracetamol), reações anafilactoides (prurido, rash, rubor, hipotensão ou broncoespasmo) ocorrem em até 10-20% dos pacientes, geralmente nos primeiros 30-60 minutos da dose de ataque. Monitorar estreitamente sinais vitais e padrão respiratório. Se ocorrer reação, interromper a infusão imediatamente e notificar o médico.",
      "Advertir o paciente de que a acetilcisteína tem um forte odor de enxofre (característico de compostos sulfídricos), o que é normal e tolerado.",
      "Garantir aspiração de vias aéreas se necessário, pois a liquefação rápida das secreções brônquicas pode inundar os pulmões em pacientes com reflexo de tosse ineficaz.",
      "Não misturar a acetilcisteína injetável com outros medicamentos na mesma seringa."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Fluimucil (Zambon) e Protocolo de Intoxicação por Paracetamol (CIATox)",
    "fontesClinicas": {
      "indicacao": "Bula Fluimucil",
      "dose": "Protocolo de Prescott / CIATox",
      "vias": "Bula profissional",
      "diluicao": "Guia ASHP e Manual de Antídotos"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 150,
      "maxDiariaMg": 300000,
      "observacao": "Dose de ataque do antídoto: 150mg/kg. Mucolítico VO: 600mg/dia. Em uso EV, monitorar reações anafilactoides e ajustar velocidade de infusão."
    }
  },
  {
    "id": "ambroxol",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Ambroxol",
    "nomesComerciais": [
      "Mucosolvan",
      "Ambroxmel",
      "Ambroxol"
    ],
    "indicacaoResumo": "Mucolítico e expectorante indicado para secreção brônquica em infecções e inflamações respiratórias.",
    "efeitosAdversosPrincipais": [
      "Pirose / queimação gástrica",
      "Náuseas e vômitos",
      "Diarreia",
      "Alterações do paladar",
      "Reações alérgicas cutâneas"
    ],
    "doseUsualReferencia": "VO: 30 mg a 60 mg duas a três vezes ao dia (Xarope Adulto: 5 mL, 3x/dia; Xarope Ped: 2,5 mL a 5 mL, 2 a 3x/dia).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente após as refeições para diminuir desconforto gástrico.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente a ingerir líquidos em abundância durante o tratamento, o que ajuda na fluidificação do muco.",
      "Avaliar e registrar o aspecto e a facilidade de eliminação da secreção respiratória.",
      "Administrar com cautela em pacientes com úlcera péptica ativa devido ao risco de irritação da mucosa gástrica.",
      "Evitar a administração simultânea com antitussígenos (pode gerar acúmulo de muco liquefeito)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Mucosolvan (Sanofi) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Mucosolvan",
      "dose": "Manual de Prescrição Pediátrica e Adulto",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 1.2,
      "maxDiariaMg": 120,
      "observacao": "Dose pediátrica usual: 0,5 a 1,2 mg/kg/dia divididos em 2 a 3 tomadas. Dose máxima diária para adultos é de 120 mg."
    }
  },
  {
    "id": "levodropropizina",
    "grupo": "Broncodilatadores e respiratórios",
    "nomeFarmaco": "Levodropropizina",
    "nomesComerciais": [
      "Antux",
      "Levotuss",
      "Levodropropizina"
    ],
    "indicacaoResumo": "Antitussígeno de ação periférica indicado para o tratamento sintomático da tosse seca e irritativa.",
    "efeitosAdversosPrincipais": [
      "Sonolência e fadiga leve",
      "Náuseas e azia",
      "Palpitações",
      "Tontura e cefaleia",
      "Reações alérgicas cutâneas"
    ],
    "doseUsualReferencia": "VO: 60 mg (10 mL de xarope) até 3 vezes ao dia, com intervalo de pelo menos 6 horas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Medir o volume correto no copo-medida ou seringa dosadora.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente a tomar o xarope nos intervalos prescritos, evitando o uso contínuo sem diagnóstico da causa da tosse.",
      "Atenção ao risco de sonolência leve (cautela ao dirigir ou operar máquinas).",
      "Administrar preferencialmente entre as refeições.",
      "Contraindicado em pacientes com hipersecreção brônquica ou função ciliar reduzida (como na síndrome de Kartagener)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Antux (Aché) e Monografia de Drogas de Ação Respiratória",
    "fontesClinicas": {
      "indicacao": "Bula Antux",
      "dose": "Bula profissional e doses recomendadas por idade",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 1,
      "maxDiariaMg": 180,
      "observacao": "Dose pediátrica: 1 mg/kg até 3x ao dia. Intervalo mínimo de 6h entre doses. Contraindicado para crianças menores de 2 anos."
    }
  },
  {
    "id": "hidrocortisona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Hidrocortisona",
    "nomesComerciais": [
      "Solu-Cortef",
      "Cortisonal",
      "Hidrocortisona"
    ],
    "indicacaoResumo": "Glicocorticoide indicado para insuficiência adrenal aguda, choque séptico refratário, crises alérgicas graves e status asthmaticus.",
    "efeitosAdversosPrincipais": [
      "Hiperglicemia",
      "Hipertensão e retenção hídrica",
      "Hipokalemia",
      "Distúrbios psiquiátricos (insônia, psicose por corticoide)",
      "Atraso na cicatrização e imunossupressão (uso crônico)"
    ],
    "doseUsualReferencia": "EV/IM: 100 mg a 500 mg a cada 6 ou 8 horas, conforme gravidade clínica.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV Direto: Reconstituir o frasco-ampola (pó liofilizado) com o diluente que acompanha (geralmente Água para Injeção) para obter 50 mg/mL. Administrar em pelo menos 1 a 5 minutos. Infusão: Diluir em SF 0,9% ou SG 5% para volumes de 50 a 250 mL (infundir em 20-30 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Incompatível em Y com diazepam, midazolam, fenitoína.",
    "cuidadosRapidosEnfermagem": [
      "Garantir reconstituição completa do pó antes de aspirar. Agitar suavemente.",
      "Monitorar rigorosamente a glicemia capilar (corticoides elevam a glicemia de forma pronunciada).",
      "Realizar controle eletrolítico (alto risco de hipokalemia e retenção de sódio com edemas).",
      "ALERTA DE ADMINISTRAÇÃO: Evitar injeção rápida (bolus imediato em segundos) para minimizar reações de calor na face, prurido perineal ou hipotensão."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Solu-Cortef (Pfizer) e Manual de Injetáveis Abbott",
    "fontesClinicas": {
      "indicacao": "Bula Solu-Cortef",
      "dose": "DailyMed/NIH - Hydrocortisone sodium succinate injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 10,
      "maxDiariaMg": 2000,
      "observacao": "Dose pediátrica usual: 1-2 mg/kg/dose (insuficiência adrenal) até 10 mg/kg/dose (choque). Ajustar conforme gravidade. Monitorar eletrólitos e glicemia."
    }
  },
  {
    "id": "dexametasona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Dexametasona",
    "nomesComerciais": [
      "Decadron",
      "DuoDecadron",
      "Dexametasona"
    ],
    "indicacaoResumo": "Corticoide potente de longa ação indicado para edema cerebral, reações alérgicas severas, antiemese induzida por quimioterapia e distúrbios inflamatórios graves.",
    "efeitosAdversosPrincipais": [
      "Hiperglicemia aguda",
      "Sensação de queimação/prurido na região perineal (via EV rápida)",
      "Agitação e insônia",
      "Hipertensão e edemas",
      "Úlcera péptica"
    ],
    "doseUsualReferencia": "VO/EV/IM: 0,5 mg a 20 mg ao dia, conforme indicação. Edema cerebral: doses de ataque de 10 mg EV seguidas de 4 mg a cada 6h.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV Direto: Injetar a solução injetável (geralmente fosfato dissódico 4 mg/mL) lentamente ao longo de 1 a 3 minutos. Infusão: Pode ser diluída em 50 a 100 mL de SF 0,9% ou SG 5%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Estabilidade em soro de até 24h em temperatura ambiente.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE ADMINISTRAÇÃO: A injeção endovenosa direta e rápida de dexametasona pode causar sensação súbita, intensa e extremamente desconfortável de queimação, calor ou prurido na região perineal e genital do paciente. Orientar o paciente e infundir a droga muito lentamente (mínimo de 3 minutos) ou diluir em soro.",
      "Controlar glicemias capilares regularmente.",
      "Evitar a aplicação IM profunda de formulações de liberação prolongada (como acetato de dexametasona) em veias ou locais superficiais para evitar atrofia cutânea e abscesso estéril.",
      "Monitorar queixas gastrointestinais. Avaliar necessidade de protetor gástrico em uso prolongado."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Decadron (Aché) e Guidelines de Cuidados Paliativos e Oncologia",
    "fontesClinicas": {
      "indicacao": "Bula Decadron comprimido e injetável",
      "dose": "DailyMed/NIH - Dexamethasone sodium phosphate injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide (Alerta de prurido perineal)"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.02,
      "maxMgKg": 0.3,
      "maxDiariaMg": 20,
      "observacao": "Dose varia conforme indicação clínica. Em edema cerebral, seguir protocolo de ataque e manutenção. Monitorar glicemia e sinais de infecção."
    }
  },
  {
    "id": "prednisona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Prednisona",
    "nomesComerciais": [
      "Meticorten",
      "Corticoide",
      "Prednisona"
    ],
    "indicacaoResumo": "Corticoide oral de ação intermediária indicado para doenças inflamatórias, autoimunes, alérgicas e imunossupressão.",
    "efeitosAdversosPrincipais": [
      "Aumento do apetite e ganho de peso",
      "Hipertensão e retenção hidrossalina",
      "Hiperglicemia",
      "Osteoporose (uso prolongado)",
      "Síndrome de Cushing (fáceis de lua cheia, estrias, giba)"
    ],
    "doseUsualReferencia": "VO: 5 mg a 80 mg ao dia, em dose única pela manhã ou fracionada.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar o comprimido inteiro junto com alimentos ou leite para reduzir irritação gástrica.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE ADMINISTRAÇÃO: Administrar prednisona preferencialmente em dose única diária pela manhã (por volta das 8 horas). Esse horário simula a curva circadiana fisiológica de secreção do cortisol endógeno, minimizando a supressão do eixo hipotálamo-hipófise-adrenal e evitando insônia noturna severa.",
      "Sempre tomar com alimentos para proteger a mucosa gástrica.",
      "NUNCA suspender a terapia com prednisona de forma abrupta após uso prolongado (mais de 14 dias). A retirada deve ser gradual (desmame) para evitar crise de insuficiência adrenal aguda, que pode ser fatal.",
      "Orientar o paciente a evitar vacinação com vírus vivo atenuado durante o uso imunossupressor."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Meticorten (Mantecorp) e Consensos de Endocrinologia",
    "fontesClinicas": {
      "indicacao": "Bula Meticorten",
      "dose": "DailyMed/NIH - Prednisone tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 2,
      "maxDiariaMg": 80,
      "observacao": "Dose pediátrica usual: 0,1 a 2 mg/kg/dia. Ajustar conforme indicação clínica. Em tratamentos prolongados, realizar desmame gradual."
    }
  },
  {
    "id": "prednisolona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Prednisolona",
    "nomesComerciais": [
      "Prelone",
      "Predsim",
      "Prednisolona"
    ],
    "indicacaoResumo": "Corticoide oral ativo de ação intermediária indicado para asma brônquica, alergias e quadros inflamatórios.",
    "efeitosAdversosPrincipais": [
      "Hiperglicemia",
      "Distúrbios gastrointestinais (náuseas, gastrite)",
      "Alterações de humor (irritabilidade, euforia)",
      "Retenção hídrica"
    ],
    "doseUsualReferencia": "VO: 5 mg a 60 mg ao dia. Pediátrico: 1 a 2 mg/kg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Xaropes ou gotas acompanham seringa dosadora ou copo-medida. Tomar com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Administrar preferencialmente pela manhã para respeitar o ciclo circadiano.",
      "Realizar desmame gradual conforme prescrição médica se o uso ultrapassar 10-14 dias.",
      "Monitorar ganho de peso rápido e aparecimento de edemas.",
      "Em pediatria, fazer dupla checagem na apresentação (concentração de gotas vs. xarope varia muito e pode gerar erros graves de dose)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Prelone (Aché) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Prelone",
      "dose": "Diretrizes Pediátricas de Asma (SBP)",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 2,
      "maxDiariaMg": 60,
      "observacao": "Dose pediátrica usual de 1-2 mg/kg/dia. Em adultos, dose máxima diária de 60 mg. Ajustar conforme resposta clínica e desmame gradual se uso prolongado."
    }
  },
  {
    "id": "metilprednisolona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Metilprednisolona",
    "nomesComerciais": [
      "Solu-Medrol",
      "Unimedrol",
      "Metilprednisolona"
    ],
    "indicacaoResumo": "Corticoide de ação rápida e potente indicado para imunossupressão severa, pulsoterapia em doenças autoimunes (lúpus, esclerose múltipla) e lesão medular aguda.",
    "efeitosAdversosPrincipais": [
      "Hipertensão aguda e arritmias cardíacas",
      "Hiperglicemia severa",
      "Suscetibilidade aumentada a infecções graves",
      "Distúrbios psiquiátricos severos",
      "Hipotensão se injetado muito rápido"
    ],
    "doseUsualReferencia": "Pulsoterapia EV: 500 mg a 1.000 mg (1 g) por dia, infundidos lentamente de 30 a 60 minutos.",
    "viasAdministracao": [
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV Direto: Reconstituir o frasco Act-O-Vial ou ampola com o diluente próprio fornecido. Pulsoterapia / Infusão: Diluir a solução reconstituída em 100 mL a 250 mL de SG 5% ou SF 0,9%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A solução final diluída é estável por 24 horas sob refrigeração.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Na pulsoterapia (doses de 500 mg a 1.000 mg), a infusão deve durar obrigatoriamente entre 30 e 60 minutos. A infusão rápida em bolus está associada a arritmias cardíacas graves (incluindo fibrilação atrial e paradas), hipotensão, rubor facial e até morte súbita.",
      "Monitorar ECG (ritmo cardíaco) e Pressão Arterial antes, durante e após a infusão.",
      "Controlar rigorosamente a glicemia capilar.",
      "Monitorar queixas de insônia profunda ou surto de agitação psicótica induzidos por altas doses de corticoide."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Solu-Medrol (Pfizer) e Guidelines de Reumatologia e Neurologia",
    "fontesClinicas": {
      "indicacao": "Bula Solu-Medrol",
      "dose": "DailyMed/NIH - Methylprednisolone sodium succinate",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide (Diretrizes de segurança na infusão de pulsoterapia)"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 30,
      "maxDiariaMg": 1000,
      "observacao": "Pulsoterapia: infundir em 30-60 min. Risco de arritmias e hipotensão se infusão rápida. Monitorar PA e frequência cardíaca durante a administração."
    }
  },
  {
    "id": "betametasona",
    "grupo": "Corticoides",
    "nomeFarmaco": "Betametasona",
    "nomesComerciais": [
      "Celestone",
      "Celestone Soluspan",
      "Betametasona"
    ],
    "indicacaoResumo": "Corticoide potente indicado para maturação pulmonar fetal (em gestantes com risco de parto prematuro), alergias graves e processos inflamatórios.",
    "efeitosAdversosPrincipais": [
      "Hiperglicemia",
      "Hipertensão arterial",
      "Supressão adrenal temporária",
      "Dor local e rubor facial"
    ],
    "doseUsualReferencia": "Maturação pulmonar fetal: 12 mg IM a cada 24 horas por 2 doses (total 24 mg). Uso sistêmico VO: 0,5 mg a 6 mg ao dia.",
    "viasAdministracao": [
      "VO",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar gotas ou comprimidos com água. IM: Celestone Soluspan é uma suspensão injetável (contém fosfato e acetato de betametasona), agitar bem antes de aspirar e injetar estritamente por via IM profunda.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Formulações IM suspensas nunca devem ser administradas por via endovenosa.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Formulações contendo ésteres de suspensão (como Celestone Soluspan) são de USO EXCLUSIVAMENTE INTRAMUSCULAR PROFUNDO. NUNCA administrar por via endovenosa, sob risco de embolia de micropartículas.",
      "No protocolo de maturação pulmonar fetal, checar rigorosamente o intervalo de 24 horas entre as duas doses e registrar a hora exata da injeção IM (quadril/glúteo).",
      "Monitorar a glicemia materna (geralmente há elevação expressiva que exige ajuste de insulinas em diabéticas gestacionais).",
      "Agitar vigorosamente a ampola de suspensão injetável antes de aplicar."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Celestone (Mantecorp) e Diretrizes da Febrasgo de Parto Prematuro",
    "fontesClinicas": {
      "indicacao": "Bula Celestone / Celestone Soluspan",
      "dose": "Diretrizes Febrasgo / ACOG (maturação pulmonar fetal)",
      "vias": "Bula profissional (Proibição EV de Celestone Soluspan)",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 6,
      "observacao": "Dose máxima diária de 6mg para uso sistêmico. Em maturação pulmonar fetal, seguir protocolo específico de 12mg IM a cada 24h por 2 doses."
    }
  },
  {
    "id": "loratadina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Loratadina",
    "nomesComerciais": [
      "Claritin",
      "Clarimed",
      "Loratadina"
    ],
    "indicacaoResumo": "Anti-histamínico de segunda geração indicado para alívio dos sintomas de rinite alérgica e urticária.",
    "efeitosAdversosPrincipais": [
      "Cefaleia",
      "Sonolência (muito rara em doses usuais)",
      "Xerostomia leve",
      "Fadiga",
      "Náuseas"
    ],
    "doseUsualReferencia": "VO: 10 mg uma vez ao dia. Crianças > 2 anos e < 30 kg: 5 mg (5 mL do xarope) ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser ingerida com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Anti-histamínico de segunda geração, o que significa que causa muito menos sonolência ou sedação do que os antialérgicos clássicos (como dexclorfeniramina ou prometazina).",
      "Orientar o paciente a tomar preferencialmente à noite se apresentar sonolência leve.",
      "Controlar a administração do xarope em crianças utilizando o copo dosador apropriado.",
      "Suspender o uso pelo menos 48 horas antes de realizar testes cutâneos de alergia (evita falso-negativos)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Claritin (Mantecorp) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Claritin",
      "dose": "DailyMed/NIH - Loratadine tablet/syrup",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.16,
      "maxMgKg": 0.2,
      "maxDiariaMg": 10,
      "observacao": "Crianças < 30kg: 5mg/dia. Crianças > 30kg e adultos: 10mg/dia. Ajustar dose em pacientes com insuficiência hepática ou renal grave."
    }
  },
  {
    "id": "desloratadina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Desloratadina",
    "nomesComerciais": [
      "Desalex",
      "Sigmasporin",
      "Esalerg",
      "Desloratadina"
    ],
    "indicacaoResumo": "Anti-histamínico de segunda geração (metabólito ativo da loratadina) para rinite alérgica e urticária.",
    "efeitosAdversosPrincipais": [
      "Boca seca",
      "Cefaleia",
      "Fadiga",
      "Sonolência leve (rara)"
    ],
    "doseUsualReferencia": "VO: 5 mg uma vez ao dia. Xarope pediátrico: doses variando de 1 mg a 2,5 mg ao dia conforme idade.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar o comprimido ou xarope independente das refeições.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garante alívio prolongado (24 horas) com baixa incidência de sonolência.",
      "Monitorar a resposta terapêutica (redução de espirros, prurido e coriza).",
      "Utilizar seringa dosadora inclusa na embalagem da solução oral para garantir dosagem pediátrica correta.",
      "Avisar ao médico se houver histórico de doença renal ou hepática grave."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Desalex (Schering-Plough) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Desalex",
      "dose": "DailyMed/NIH - Desloratadine",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.2,
      "maxDiariaMg": 5,
      "observacao": "Dose pediátrica: 6-11 meses (1mg/dia), 1-5 anos (1,25mg/dia), 6-11 anos (2,5mg/dia). Adultos e >12 anos: 5mg/dia. Ajustar em insuficiência renal."
    }
  },
  {
    "id": "dexclorfeniramina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Dexclorfeniramina",
    "nomesComerciais": [
      "Polaramine",
      "Polaryn",
      "Dexclorfeniramina"
    ],
    "indicacaoResumo": "Anti-histamínico de primeira geração indicado para reações alérgicas generalizadas, prurido, urticária e picadas de insetos.",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Boca seca e visão turva",
      "Retenção urinária",
      "Constipação",
      "Hipotensão postural"
    ],
    "doseUsualReferencia": "VO: 2 mg (comprimido ou 5 mL de xarope) a cada 6 ou 8 horas. Repetitivo máx. 12 mg/dia.",
    "viasAdministracao": [
      "VO",
      "Tópica"
    ],
    "preparoDiluicao": "Uso oral ou dermatológico. Creme: aplicar na pele limpa.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA: Causa sonolência acentuada em grande parte dos pacientes. Orientar expressamente o paciente a não dirigir veículos, operar maquinários perigosos ou realizar tarefas de risco durante o tratamento. Evitar associação com bebidas alcoólicas e calmantes (efeito depressor aditivo).",
      "Em idosos, usar com extrema cautela pelo risco elevado de retenção urinária, tontura (queda) e piora cognitiva (efeitos anticolinérgicos clássicos).",
      "Monitorar a ocorrência de boca seca - sugerir pequenos goles de água e balas sem açúcar.",
      "Avaliar integridade cutânea antes de aplicar o creme dermatológico."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Polaramine (Mantecorp) e Critérios de Beers",
    "fontesClinicas": {
      "indicacao": "Bula Polaramine",
      "dose": "Bula profissional",
      "vias": "Bula profissional",
      "altoRisco": "Critérios de Beers - Riscos de quedas e confusão mental em idosos por anticolinérgicos"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.035,
      "maxMgKg": 0.05,
      "maxDiariaMg": 12,
      "observacao": "Dose pediátrica usual: 0,15 mg/kg/dia divididos em 3 ou 4 tomadas. Não exceder 12 mg/dia. Pode causar sedação; monitorar em pacientes pediátricos."
    }
  },
  {
    "id": "prometazina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Prometazina",
    "nomesComerciais": [
      "Fenergan",
      "Prometazina"
    ],
    "indicacaoResumo": "Anti-histamínico de primeira geração, sedativo e antiemético indicado para reações alérgicas severas, enjoos e náuseas em pós-operatório.",
    "efeitosAdversosPrincipais": [
      "Sedação profunda e sonolência",
      "Hipotensão arterial e tontura",
      "Irritação tecidual severa (necrose local por via EV inadequada)",
      "Boca seca e constipação",
      "Retenção urinária"
    ],
    "doseUsualReferencia": "VO/IM/EV: 25 mg a 50 mg. Repetir conforme prescrição (máx. 100 mg/dia).",
    "viasAdministracao": [
      "VO",
      "IM",
      "EV"
    ],
    "preparoDiluicao": "IM: Aplicação profunda no quadrante superior externo do glúteo (preferível). EV: DILUIÇÃO CRÍTICA. Diluir a ampola (50 mg/2mL) em pelo menos 50 mL a 100 mL de SF 0,9% ou SG 5% e infundir de forma lenta (15-20 minutos).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Nunca administrar por via intra-arterial ou subcutânea (alto risco de gangrena).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA E EXTRAVASAMENTO: A prometazina injetável é extremamente irritante e cáustica para a parede vascular e tecidos adjacentes. O extravasamento intravenoso ou a injeção acidental intra-arterial podem provocar espasmo arterial severo, necrose de tecidos periféricos, gangrena química e necessidade de amputação de membros. A via IM profunda é altamente recomendada. Se administrada por via EV, garantir acesso periférico calibroso e patente (refluxo de sangue livre), diluir a dose em 100 mL de SF 0,9% e infundir lentamente.",
      "Garantir proteção contra quedas devido à sonolência profunda e tonturas que a prometazina provoca.",
      "Monitorar a Pressão Arterial (risco de hipotensão postural acentuada).",
      "Uso contraindicado em menores de 2 anos pelo risco de depressão respiratória fatal."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Alertas de Extravasamento de Prometazina do ISMP e Bula Fenergan (Sanofi)",
    "fontesClinicas": {
      "indicacao": "Bula Fenergan injetável/comprimidos",
      "dose": "DailyMed/NIH - Promethazine hydrochloride injection",
      "vias": "Bula profissional (Restrições de vias e riscos arteriais)",
      "altoRisco": "Alerta ISMP - Risco de lesão tecidual severa por prometazina endovenosa"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.5,
      "maxDiariaMg": 100,
      "observacao": "Dose pediátrica usual: 0,125 a 0,5 mg/kg/dose. EV: administrar lentamente para evitar hipotensão. Contraindicado em menores de 2 anos."
    }
  },
  {
    "id": "fexofenadina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Fexofenadina",
    "nomesComerciais": [
      "Allegra",
      "Rafex",
      "Fexofenadina"
    ],
    "indicacaoResumo": "Anti-histamínico de segunda geração não sedante indicado para sintomas de rinite alérgica e urticária.",
    "efeitosAdversosPrincipais": [
      "Cefaleia",
      "Sonolência (extremamente rara)",
      "Náuseas e tontura",
      "Xerostomia"
    ],
    "doseUsualReferencia": "VO: 120 mg a 180 mg uma vez ao dia (adultos). Crianças 2-11 anos: 30 mg a 60 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Engolir com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE ADMINISTRAÇÃO: Evitar administrar fexofenadina juntamente com sucos de frutas (laranja, maçã ou toranja/grapefruit). Esses sucos contêm compostos que inibem transportadores intestinais (OATP1A2), reduzindo a absorção e a eficácia biológica do antialérgico em até 30-40%. Tomar apenas com água.",
      "Não sedante: excelente perfil de segurança para uso durante o dia (não compromete condução de veículos).",
      "Evitar a ingestão simultânea com antiácidos contendo alumínio e magnésio (aguardar intervalo de 2 horas)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Allegra (Sanofi) e Estudos de Interação Nutricional FDA",
    "fontesClinicas": {
      "indicacao": "Bula Allegra",
      "dose": "DailyMed/NIH - Fexofenadine hydrochloride tablet",
      "vias": "Bula profissional",
      "diluicao": "Estudos de interação OATP1A2 - Sucos de frutas"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 180,
      "observacao": "Crianças de 2-11 anos: 30mg 2x/dia. Adultos e crianças >12 anos: 120mg a 180mg 1x/dia. Ajustar dose em pacientes com insuficiência renal."
    }
  },
  {
    "id": "hidroxizina",
    "grupo": "Antialérgicos",
    "nomeFarmaco": "Hidroxizina",
    "nomesComerciais": [
      "Hixizine",
      "Prurizin",
      "Hidroxizina"
    ],
    "indicacaoResumo": "Anti-histamínico de primeira geração e ansiolítico leve indicado para prurido, urticária e dermatites atópicas.",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Boca seca e constipação",
      "Retenção urinária",
      "Prolongamento do intervalo QT (raro, em susceptíveis)"
    ],
    "doseUsualReferencia": "VO: 25 mg duas a três vezes ao dia (adultos). Pediátrico: 0,5 a 2 mg/kg/dia fracionados.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Gotas ou xarope devem ser medidos com seringa/copo dosador. Tomar com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente sobre a sonolência importante. Evitar atividades que exijam atenção.",
      "Em idosos, avaliar risco de delírio, retenção urinária ou quedas decorrentes do efeito anticolinérgico.",
      "Monitorar resposta em pacientes com prurido intenso na pele.",
      "Fazer o rodízio de locais de prurido para orientar a hidratação cutânea."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Hixizine (Theraskin) e Critérios de Beers",
    "fontesClinicas": {
      "indicacao": "Bula Hixizine",
      "dose": "Manual de Práticas em Dermatologia / Pediatria SBP",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 2,
      "maxDiariaMg": 100,
      "observacao": "Dose diária pediátrica fracionada. Em adultos, dose usual de 25mg 2-3x/dia. Monitorar sedação excessiva e efeitos anticolinérgicos."
    }
  },
  {
    "id": "pantoprazol",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Pantoprazol",
    "nomesComerciais": [
      "Pantozol",
      "Panto",
      "Pantoprazol"
    ],
    "indicacaoResumo": "Inibidor da bomba de prótons (IBP) para tratamento de gastrite, úlcera péptica, esofagite de refluxo e profilaxia de úlcera de estresse.",
    "efeitosAdversosPrincipais": [
      "Cefaleia e tontura",
      "Diarreia ou dor abdominal",
      "Hipomagnesemia (em uso crônico prolongado)",
      "Prurido cutâneo"
    ],
    "doseUsualReferencia": "VO: 20 mg a 40 mg uma vez ao dia. EV: 40 mg uma ou duas vezes ao dia (para sangramento digestivo alto ativo).",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar inteiro antes do café da manhã. EV Direto: Reconstituir o frasco de 40 mg com 10 mL de SF 0,9% e injetar lentamente em 2 a 5 minutos. Infusão: Diluir a solução reconstituída em 100 mL de SF 0,9% ou SG 5% e infundir em 15-30 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Não reconstituir ou misturar com outras drogas no mesmo equipo.",
    "cuidadosRapidosEnfermagem": [
      "VO: Os comprimidos de pantoprazol possuem revestimento entérico e devem ser deglutidos inteiros, sem partir ou mastigar, cerca de 30 minutos antes da primeira refeição (café da manhã).",
      "EV: Monitorar o sítio de punção venosa contra reações locais e flebite.",
      "Garantir administração EV lenta para diminuir dor ou náuseas transitórias.",
      "Monitorar magnésio sérico em pacientes sob uso prolongado (anos)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Pantozol (Takeda) e Manual de Injetáveis do Hospital Sírio-Libanês",
    "fontesClinicas": {
      "indicacao": "Bula Pantozol",
      "dose": "DailyMed/NIH - Pantoprazole sodium injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição de Injetáveis e Estabilidade da Takeda"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 1,
      "maxDiariaMg": 80,
      "observacao": "Dose pediátrica usual: 0,5-1 mg/kg/dia. Em adultos, dose máxima usual de 40mg/dia, podendo chegar a 80mg/dia em casos específicos de hipersecreção."
    }
  },
  {
    "id": "ranitidina",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Ranitidina",
    "nomesComerciais": [
      "Antak",
      "Ranitil",
      "Ranitidina"
    ],
    "indicacaoResumo": "Antagonista do receptor H2 de histamina indicado para refluxo, gastrite e profilaxia de sangramento gastrointestinal.",
    "efeitosAdversosPrincipais": [
      "Bradicardia (se infusão EV rápida)",
      "Cefaleia e tontura",
      "Confusão mental (especialmente em idosos hospitalizados)",
      "Diarreia ou obstipação"
    ],
    "doseUsualReferencia": "VO: 150 mg a 300 mg ao dia. EV: 50 mg a cada 6 ou 8 horas.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV Direto: Diluir a ampola de 50 mg/2mL em SF 0,9% ou SG 5% para obter volume de 20 mL e injetar lentamente em pelo menos 5 minutos. Infusão: Diluir em 100 mL de SF/SG e infundir em 15-20 min.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE INFUSÃO: A ranitidina endovenosa injetada em bolus rápido (segundos) pode provocar bradicardia sinusal severa, arritmia cardíaca e hipotensão arterial por bloqueio de receptores H2 cardíacos. Garantir diluição para 20 mL e injeção lenta em no mínimo 5 minutos.",
      "Monitorar a função cognitiva e comportamento de pacientes idosos no CTI (ranitidina pode induzir quadros de confusão e delírio por ultrapassar barreira hematoencefálica).",
      "Avaliar função renal (exige ajuste de dose em nefropatas)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Antak (GlaxoSmithKline) e Recomendações de Farmacologia Clínica",
    "fontesClinicas": {
      "indicacao": "Bula Antak",
      "dose": "DailyMed/NIH - Ranitidine injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide (Alerta de arritmia em bolus)"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 2,
      "maxDiariaMg": 300,
      "observacao": "Dose pediátrica usual: 2-4 mg/kg/dia divididos em 2 doses. Em adultos, dose máxima de 300mg/dia. Administrar EV lentamente para evitar bradicardia."
    }
  },
  {
    "id": "simeticona",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Simeticona",
    "nomesComerciais": [
      "Luftal",
      "Flagass",
      "Simeticona"
    ],
    "indicacaoResumo": "Antiflatulento indicado para excesso de gases no trato gastrointestinal e preparação para exames diagnósticos.",
    "efeitosAdversosPrincipais": [
      "Diarreia leve (raro)",
      "Náuseas",
      "Constipação"
    ],
    "doseUsualReferencia": "VO (Gotas): 40 mg (16 gotas) a cada 6 ou 8 horas. Comprimidos: 40 mg a 125 mg, até 4 vezes ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Apresentação em gotas: agitar vigorosamente o frasco antes de gotejar. Pode ser administrado puro ou misturado em água/sucos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir a agitação correta da suspensão oral (gotas) antes de administrar para garantir a homogeneização do princípio ativo.",
      "Administrar preferencialmente após as refeições ou ao deitar.",
      "Registrar a eficácia do medicamento (eliminação de flatos e alívio da dor/distensão abdominal).",
      "Gotas pediátricas podem ser misturadas ao leite da mamadeira ou papinhas."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Luftal (Reckitt Benckiser) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Luftal gotas e comprimido",
      "dose": "Tabelas de dosagem por faixa etária Luftal",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 500,
      "observacao": "Dose máxima diária recomendada de 500mg. Em pediatria, a dose usual é de 40mg (16 gotas) até 4 vezes ao dia, conforme orientação médica."
    }
  },
  {
    "id": "lactulose",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Lactulose",
    "nomesComerciais": [
      "Duphalac",
      "Puran T4 (erro comum - atenção)",
      "Lactulona",
      "Lactulose"
    ],
    "indicacaoResumo": "Laxante osmótico para constipação intestinal crônica e redução da amônia sérica na encefalopatia hepática.",
    "efeitosAdversosPrincipais": [
      "Diarreia e desidratação (em doses altas)",
      "Cólica abdominal e flatulência",
      "Náuseas",
      "Desequilíbrio eletrolítico"
    ],
    "doseUsualReferencia": "VO/Via Sonda: Constipação: 15 a 30 mL ao dia. Encefalopatia Hepática: 20 a 30 mL a cada 6 ou 8 horas (ajustar dose para obter 2 a 3 evacuações pastosas/dia). Retal (Enema): 300 mL em 700 mL de água.",
    "viasAdministracao": [
      "VO",
      "Retal"
    ],
    "preparoDiluicao": "VO: Tomar pura ou diluída em água, suco ou misturada a alimentos. Retal (Enema): Diluir 300 mL de lactulose em 700 mL de água destilada/morna (reter por 30-60 min).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "MONITORAÇÃO CRÍTICA NA ENCEFALOPATIA HEPÁTICA: O objetivo terapêutico na encefalopatia é clarear a amônia pelas fezes. Ajustar a frequência e dose de lactulose para garantir que o paciente evacue de 2 a 3 vezes ao dia de forma pastosa. Se houver diarreia líquida profusa, notificar o médico (risco de hiponatremia, desidratação e piora do coma).",
      "Monitorar o estado mental e o grau de confusão do paciente cirrótico para avaliar a eficácia do tratamento.",
      "Orientar o paciente que a flatulência e borborigmos são comuns no início da terapia.",
      "Via retal: realizar o enema de lactulose com sonda retal e garantir retenção recomendada."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Duphalac (Abbott) e Diretrizes de Hepatologia da SBH",
    "fontesClinicas": {
      "indicacao": "Bula Duphalac",
      "dose": "Diretrizes de Encefalopatia Hepática SBH",
      "vias": "Bula profissional",
      "diluicao": "Instruções de preparo de enema de retenção de lactulose"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 2,
      "maxDiariaMg": 180000,
      "observacao": "Dose ajustada conforme resposta clínica (2-3 evacuações/dia). Em encefalopatia, a dose pode ser maior. Considerar 667mg/mL na conversão para mg."
    }
  },
  {
    "id": "bisacodil",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Bisacodil",
    "nomesComerciais": [
      "Dulcolax",
      "Bisalax",
      "Bisacodil"
    ],
    "indicacaoResumo": "Laxante estimulante de ação local indicado para constipação e esvaziamento intestinal pré-exames.",
    "efeitosAdversosPrincipais": [
      "Cólicas abdominais fortes",
      "Náuseas",
      "Diarreia e desidratação",
      "Irritação retal (se supositório)",
      "Hipokalemia (uso abusivo)"
    ],
    "doseUsualReferencia": "VO: 5 mg a 10 mg à noite. Via Retal: 10 mg (supositório).",
    "viasAdministracao": [
      "VO",
      "Retal"
    ],
    "preparoDiluicao": "VO: Comprimidos com revestimento entérico. Engolir inteiros sem mastigar ou partir. Retal: Aplicar o supositório por via retal profunda.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE ADMINISTRAÇÃO: Os comprimidos de bisacodil não devem ser tomados com leite ou juntamente com antiácidos (bloqueadores H2, IBPs ou hidróxido). O leite e os antiácidos aumentam o pH gástrico, provocando a dissolução prematura da cobertura entérica do comprimido ainda no estômago, o que causa dor epigástrica intensa, náuseas e vômitos.",
      "Garantir que os comprimidos sejam engolidos inteiros; não macerar de forma alguma.",
      "Orientar o paciente a não fazer uso abusivo e rotineiro de laxantes estimulantes (risco de dependência intestinal e atonia do cólon).",
      "Registrar padrão e aspecto das evacuações."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Dulcolax (Boehringer Ingelheim) e Práticas de Enfermagem Gastrointestinal",
    "fontesClinicas": {
      "indicacao": "Bula Dulcolax comprimidos/supositórios",
      "dose": "Bula profissional",
      "vias": "Bula profissional",
      "altoRisco": "Alerta de interação gástrica com antiácidos e laticínios"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 10,
      "observacao": "Dose máxima diária de 10mg. Não utilizar por períodos prolongados sem orientação médica. Contraindicado em casos de obstrução intestinal."
    }
  },
  {
    "id": "oleo-mineral",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Óleo mineral",
    "nomesComerciais": [
      "Nujol",
      "Óleo Mineral Puro"
    ],
    "indicacaoResumo": "Laxante lubrificante indicado para constipação intestinal crônica e facilitação da evacuação em hemorroidas ou pós-cirurgias.",
    "efeitosAdversosPrincipais": [
      "Pneumonia lipoídica (por aspiração acidental)",
      "Vazamento anal de óleo (prurido anal)",
      "Redução da absorção de vitaminas lipossolúveis (A, D, E, K - uso crônico)",
      "Cólicas abdominais leves"
    ],
    "doseUsualReferencia": "VO: 15 mL a 45 mL ao dia (geralmente à noite ou fracionada). Retal: 100 mL a 120 mL em enema.",
    "viasAdministracao": [
      "VO",
      "Retal"
    ],
    "preparoDiluicao": "VO: Administrar puro. Retal: Pronto para uso em enema comercial ou seringa com sonda retal.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: Risco severo de aspiração pulmonar levando a pneumonia lipoídica (quadro inflamatório grave e potencialmente fatal). NUNCA administrar óleo mineral por via oral a pacientes acamados, idosos com disfagia, pacientes com alteração do nível de consciência, refluxo severo ou distúrbios de deglutição. Administrar estritamente com o paciente sentado e nunca próximo ao horário de deitar (aguardar pelo menos 2 horas antes de deitar).",
      "Evitar o uso crônico diário para não prejudicar a absorção de vitaminas lipossolúveis (A, D, E, K).",
      "Orientar o paciente de que pode ocorrer minoração/escorrimento anal de óleo (mancha na roupa íntima).",
      "Não administrar óleo mineral simultaneamente com laxantes emolientes (docusato), pois aumenta absorção sistêmica do óleo."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Alertas de Pneumonologia e Toxicologia Clínica e Bula Nujol (Schering-Plough)",
    "fontesClinicas": {
      "indicacao": "Bula Nujol",
      "dose": "Bula profissional",
      "vias": "Bula profissional (Alerta de aspiração/pneumonia lipoídica)",
      "altoRisco": "Alerta da FDA sobre toxicidade por aspiração de óleo mineral"
    }
  },
  {
    "id": "loperamida",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Loperamida",
    "nomesComerciais": [
      "Imosec",
      "Diasec",
      "Loperamida"
    ],
    "indicacaoResumo": "Antidiarreico opioide sintético indicado para tratamento sintomático de diarreia aguda não infecciosa ou crônica.",
    "efeitosAdversosPrincipais": [
      "Obstipação severa",
      "Cólicas abdominais e flatulência",
      "Xerostomia e tontura",
      "Megacólon tóxico (em colite ulcerativa)",
      "Prolongamento do intervalo QT (em doses excessivas)"
    ],
    "doseUsualReferencia": "VO: Iniciar com 4 mg (2 comprimidos), seguidos de 2 mg (1 comprimido) após cada evacuação líquida (máx. 16 mg/dia).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Engolir o comprimido com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Contraindicado formalmente na suspeita de diarreia de causa infecciosa (como disenteria bacteriana com febre alta e sangue/pus nas fezes, ou colite pseudomembranosa por C. difficile). A inibição do peristaltismo impede a eliminação de toxinas e patógenos, podendo precipitar sepse, obstrução intestinal grave ou megacólon tóxico.",
      "Suspender a medicação imediatamente se houver constipação ou distensão abdominal súbita.",
      "Controlar a hidratação oral ou venosa concomitante do paciente diarreico.",
      "Orientar a não ultrapassar a dose diária prescrita (risco de arritmias cardíacas graves)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Imosec (Janssen-Cilag) e Protocolos de Manejo de Diarreia da OMS",
    "fontesClinicas": {
      "indicacao": "Bula Imosec",
      "dose": "Diretrizes OMS sobre Diarreia",
      "vias": "Bula profissional",
      "altoRisco": "Alerta FDA sobre abuso de loperamida e cardiotoxicidade (prolongamento QT)"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 16,
      "observacao": "Contraindicado em crianças menores de 2 anos. Em diarreia aguda, não exceder 16mg/dia. Suspender se não houver melhora em 48h ou se houver febre."
    }
  },
  {
    "id": "racecadotrila",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Racecadotrila",
    "nomesComerciais": [
      "Tiorfan",
      "Racecadotrila"
    ],
    "indicacaoResumo": "Antidiarreico antissecretor puro (inibidor da encefalinase) indicado para diarreia aguda em adultos e crianças.",
    "efeitosAdversosPrincipais": [
      "Cefaleia",
      "Rash cutâneo / prurido",
      "Obstipação (muito menos frequente que loperamida)",
      "Amigdalite leve"
    ],
    "doseUsualReferencia": "VO: 100 mg a cada 8 horas (adultos) até a cura da diarreia. Crianças > 3 meses: doses de sachê de 10 mg a 30 mg conforme peso.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Cápsulas: engolir inteiras. Sachê pediátrico: dissolver o conteúdo em água, mamadeira ou misturar ao alimento.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Diferente da loperamida, a racecadotrila é um agente antissecretor de água no lúmen intestinal, sem alterar o tempo de trânsito intestinal. É mais segura na diarreia infecciosa pois não causa retenção de toxinas.",
      "Manter terapia de reidratação oral (sais de reidratação) associada.",
      "Orientar os pais sobre a correta diluição dos sachês pediátricos.",
      "Notificar o médico se a diarreia persistir por mais de 48-72 horas ou se houver sangue nas fezes."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tiorfan (Aché) e Consensos de Pediatria SBP",
    "fontesClinicas": {
      "indicacao": "Bula Tiorfan",
      "dose": "Doses pediátricas recomendadas pela Sociedade Brasileira de Pediatria",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 1.5,
      "maxMgKg": 2,
      "maxDiariaMg": 300,
      "observacao": "Dose pediátrica usual: 1,5 mg/kg por dose, 3x ao dia. Adultos: 100 mg, 3x ao dia. Não exceder 300 mg/dia. Suspender após 7 dias de tratamento."
    }
  },
  {
    "id": "domperidona",
    "grupo": "Gastrointestinais",
    "nomeFarmaco": "Domperidona",
    "nomesComerciais": [
      "Motilium",
      "Domperix",
      "Domperidona"
    ],
    "indicacaoResumo": "Procinético e antiemético indicado para alívio de náuseas, vômitos, sensação de empanzinamento e refluxo gastroesofágico.",
    "efeitosAdversosPrincipais": [
      "Prolongamento do intervalo QT e arritmia cardíaca",
      "Aumento de prolactina (galactorreia, ginecomastia)",
      "Cefaleia e boca seca",
      "Cólicas abdominais leves"
    ],
    "doseUsualReferencia": "VO: 10 mg até 3 vezes ao dia (máx. 30 mg/dia). Administrar de 15 a 30 minutos antes das refeições.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar preferencialmente antes das refeições (com o estômago vazio) para acelerar a absorção.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE SEGURANÇA CARDÍACA: A domperidona pode prolongar o intervalo QT e está associada a arritmias ventriculares graves, especialmente em pacientes com mais de 60 anos ou em uso concomitante de drogas que também prolongam o QT (como amiodarona, claritromicina, cetoconazol). Monitorar e notificar queixas de palpitações ou síncope.",
      "Administrar obrigatoriamente 15 a 30 minutos ANTES das refeições. Se tomada após as refeições, a absorção é retardada.",
      "Avaliar queixas de sensibilidade mamária, galactorreia (saída de leite) ou ginecomastia, que ocorrem pelo aumento da prolactina induzido pelo bloqueio dopaminérgico.",
      "Contraindicada em sangramentos gastrointestinais ativos, obstrução mecânica ou perfuração intestinal."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Motilium (Janssen-Cilag) e Alertas de Segurança Cardiovascular ANVISA/FDA",
    "fontesClinicas": {
      "indicacao": "Bula Motilium",
      "dose": "DailyMed/NIH - Domperidone",
      "vias": "Bula profissional",
      "altoRisco": "Alertas ANVISA sobre riscos de prolongamento de intervalo QT"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.25,
      "maxMgKg": 0.5,
      "maxDiariaMg": 30,
      "observacao": "Dose pediátrica usual: 0,25-0,5 mg/kg/dose, até 3x/dia. Dose máxima diária de 30mg. Administrar 15-30 min antes das refeições."
    }
  },
  {
    "id": "ondansetrona",
    "grupo": "Antieméticos",
    "nomeFarmaco": "Ondansetrona",
    "nomesComerciais": [
      "Vonau Flash",
      "Zofran",
      "Nausedron",
      "Ondansetrona"
    ],
    "indicacaoResumo": "Antiemético antagonista do receptor 5-HT3 indicado para prevenção e tratamento de náuseas e vômitos induzidos por quimioterapia, radioterapia e pós-operatório.",
    "efeitosAdversosPrincipais": [
      "Cefaleia (muito comum)",
      "Obstipação intestinal severa",
      "Prolongamento do intervalo QT (em altas doses ou infusão rápida)",
      "Sensação de calor e rubor facial",
      "Tontura"
    ],
    "doseUsualReferencia": "VO/EV/IM: 4 mg a 8 mg a cada 8 ou 12 horas. Dose máxima diária usual: 16 mg a 24 mg.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO (Comprimido orodispersível - ex: Vonau Flash): Colocar sobre a língua para dissolução imediata, não mastigar ou engolir inteiro com água. EV Direto: Injetar ampola pura lentamente (em 2 a 5 minutos). Infusão: Diluir em 50 a 100 mL de SF 0,9% ou SG 5% (infundir em 15 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Ondansetrona pode causar prolongamento dose-dependente do intervalo QT no ECG, com risco de torsades de pointes (arritmia ventricular fatal). Evitar infusão EV rápida em bolus (injetar em pelo menos 2 a 5 minutos). Cuidados redobrados em cardiopatas, hipocalêmicos e usuários de antiarritmicos.",
      "Comprimidos orodispersíveis (Flash): Orientar o paciente a retirar o comprimido do blister com as mãos secas e colocar sobre a língua, onde deve se dissolver em segundos com a própria saliva. Não ingerir líquido em seguida.",
      "Monitorar a ocorrência de obstipação, que é um efeito colateral comum devido ao retardo no trânsito colônico.",
      "A cefaleia é uma queixa frequente pós-administração - tratar com analgésicos simples conforme prescrição."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Vonau Flash (Biolab), Zofran (GSK) e Guideline de Antiemese ASCO/MASCC",
    "fontesClinicas": {
      "indicacao": "Bula Zofran / Vonau Flash",
      "dose": "DailyMed/NIH - Ondansetron injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide (Alerta de prolongamento QT)"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.15,
      "maxDiariaMg": 24,
      "observacao": "Dose pediátrica usual: 0,1 a 0,15 mg/kg. Em adultos, dose única EV não deve exceder 16 mg para evitar prolongamento do intervalo QT."
    }
  },
  {
    "id": "metoclopramida",
    "grupo": "Antieméticos",
    "nomeFarmaco": "Metoclopramida",
    "nomesComerciais": [
      "Plasil",
      "Metoclosan",
      "Metoclopramida"
    ],
    "indicacaoResumo": "Procinético e antiemético indicado para náuseas, vômitos, refluxo gastroesofágico e gastroparesia diabética.",
    "efeitosAdversosPrincipais": [
      "Reações extrapiramidais (espasmos musculares, torcicolo, crise oculógira, caretas)",
      "Acatisia (inquietação motora incontrolável)",
      "Sonolência severa e fadiga",
      "Hipotensão",
      "Hiperprolactinemia"
    ],
    "doseUsualReferencia": "VO/EV/IM: 10 mg a cada 8 horas. Dose máxima diária: 30 mg ou 0,5 mg/kg.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar antes das refeições. EV Direto: DILUIÇÃO/INFUSÃO RECOMENDADA. Diluir a ampola de 10 mg/2mL em 10 mL a 20 mL de SF 0,9% e administrar muito lentamente (mínimo de 1 a 2 minutos). Infusão: Diluir em 50 mL de SF 0,9% (infundir em 15 min).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Proteger da luz após diluição.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Risco elevado de reações extrapiramidais agudas (espasmos musculares na face, pescoço e dorso, torcicolo, distonia facial) e acatisia extrema (agitação e incapacidade de ficar parado), especialmente em crianças, adultos jovens (< 30 anos) ou quando administrada por via EV rápida. NUNCA fazer em bolus rápido de segundos. Injetar diluída de forma extremamente lenta (mínimo 1-2 minutos). Se ocorrer crise distônica, suspender imediatamente e ter à mão biperideno ou difenidramina (antídotos).",
      "Monitorar sonolência intensa pós-administração (risco de queda).",
      "Evitar o uso em portadores de doença de Parkinson (bloqueio dopaminérgico piora os sintomas motores).",
      "Uso limitado a no máximo 5 dias consecutivos para prevenir discinesia tardia irreversível."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Plasil (Sanofi) e Alertas de Discinesia Tardia da FDA",
    "fontesClinicas": {
      "indicacao": "Bula Plasil",
      "dose": "DailyMed/NIH - Metoclopramide injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide (Cuidados na velocidade de infusão para acatisia)"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.15,
      "maxDiariaMg": 30,
      "observacao": "Dose máxima diária de 30mg ou 0,5mg/kg/dia. Risco de reações extrapiramidais. Administrar EV lentamente (3 min) para evitar ansiedade e inquietação."
    }
  },
  {
    "id": "dimenidrinato",
    "grupo": "Antieméticos",
    "nomeFarmaco": "Dimenidrinato",
    "nomesComerciais": [
      "Dramin",
      "Dramin B6",
      "Dimenidrinato"
    ],
    "indicacaoResumo": "Antiemético e anti-histamínico indicado para prevenção e tratamento de náuseas, vômitos e cinetose (enjoo de movimento).",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Hipotensão severa (se EV rápido)",
      "Boca seca e visão turva",
      "Retenção urinária",
      "Cefaleia"
    ],
    "doseUsualReferencia": "VO/EV/IM: 50 mg a 100 mg a cada 4 ou 6 horas. Dose máxima diária usual: 400 mg (VO) ou 300 mg (EV).",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar comprimidos com água. EV: DILUIÇÃO OBRIGATÓRIA. Diluir a ampola (Dramin B6 DL - 50 mg/1mL) em pelo menos 20 a 100 mL de SF 0,9% ou SG 5% e infundir de forma lenta (15 a 20 minutos).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Nunca injetar na via EV pura/concentrada.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE INFUSÃO: A injeção endovenosa rápida de dimenidrinato pode causar hipotensão arterial abrupta e severa, tontura extrema, palpitações e sedação imediata. Diluir a ampola obrigatoriamente e infundir muito lentamente, monitorando a PA do paciente.",
      "Garantir proteção antiqueda ativa. O medicamento causa sonolência profunda e rebaixamento do estado de alerta.",
      "Atenção ao risco de delírio e retenção urinária em idosos (efeito anticolinérgico).",
      "Formulações contendo piridoxina (vitamina B6) ajudam a reduzir náuseas (comum na gestação), mas os cuidados de infusão são idênticos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Dramin B6 (Takeda) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Dramin B6 / Dramin B6 DL injetável",
      "dose": "Bula profissional",
      "vias": "Bula profissional",
      "diluicao": "Guia de injetáveis de hospitais universitários (Alerta de diluição para EV)"
    },
    "faixaDoseSegura": {
      "minMgKg": 1,
      "maxMgKg": 1.5,
      "maxDiariaMg": 400,
      "observacao": "Dose pediátrica usual: 1 a 1,5 mg/kg/dose (máx 50mg/dose). Em adultos, dose máxima diária de 400mg (VO) ou 300mg (EV). Evitar em menores de 2 anos."
    }
  },
  {
    "id": "bromoprida",
    "grupo": "Antieméticos",
    "nomeFarmaco": "Bromoprida",
    "nomesComerciais": [
      "Digesan",
      "Pramil",
      "Bromoprida"
    ],
    "indicacaoResumo": "Procinético e antiemético indicado para distúrbios da motilidade gastrointestinal, náuseas, vômitos e refluxo.",
    "efeitosAdversosPrincipais": [
      "Sonolência e fadiga",
      "Reações extrapiramidais (espasmos musculares, distonias - embora menos frequentes que metoclopramida)",
      "Acatisia",
      "Cefaleia"
    ],
    "doseUsualReferencia": "VO/EV/IM: 10 mg a cada 8 horas.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Administrar gotas ou comprimidos com água. EV Direto: Injetar lentamente a ampola de 10 mg/2mL pura ou diluída em 10 mL de SF 0,9% em 1 a 2 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "Garantir administração EV lenta para reduzir o risco de acatisia (agitação) ou tontura.",
      "Monitorar a ocorrência de sintomas extrapiramidais (espasmos musculares na face ou pescoço), principalmente em jovens.",
      "Evitar o uso concomitante com neurolépticos (aumenta risco de reações extrapiramidais graves).",
      "Auxiliar na deambulação pelo risco de sonolência."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Digesan (Sanofi-Aventis) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Digesan",
      "dose": "Bula profissional",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 0.2,
      "maxDiariaMg": 30,
      "observacao": "Dose pediátrica usual: 0,1 a 0,2 mg/kg/dose, até 3x ao dia. Dose máxima diária de 30mg. Risco de reações extrapiramidais em crianças."
    }
  },
  {
    "id": "meclizina",
    "grupo": "Antieméticos",
    "nomeFarmaco": "Meclizina",
    "nomesComerciais": [
      "Meclin",
      "Bonine",
      "Meclizina"
    ],
    "indicacaoResumo": "Anti-histamínico H1 antiemético indicado para prevenção e tratamento de náuseas, vômitos e tonturas causados por cinetose ou vertigem (labirintite).",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Boca seca (xerostomia)",
      "Visão turva",
      "Fadiga",
      "Retenção urinária"
    ],
    "doseUsualReferencia": "VO: 25 mg a 100 mg ao dia, divididos em doses ou em tomada única (25 mg 1h antes de viajar).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar o comprimido com água, junto ou não com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente a tomar o medicamento cerca de 1 hora antes de viagens ou exposições a movimentos para garantir o efeito contra cinetose.",
      "Alerta sobre a sonolência importante. Não dirigir ou operar máquinas.",
      "Em idosos com labirintite, monitorar rigorosamente o risco de queda (efeito sedativo + vertigem residual).",
      "Monitorar queixas de boca seca e retenção urinária (efeito anticolinérgico)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Meclin (Apsen) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Meclin",
      "dose": "DailyMed/NIH - Meclizine hydrochloride",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Uso pediátrico não recomendado para menores de 12 anos sem orientação médica. Dose máxima diária de 100mg. Pode causar sonolência acentuada."
    }
  },
  {
    "id": "cetoprofeno",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Cetoprofeno",
    "nomesComerciais": [
      "Profenid",
      "Ceprofen",
      "Cetoprofeno"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) com potente ação analgésica e antitérmica.",
    "efeitosAdversosPrincipais": [
      "Dispepsia e dor epigástrica",
      "Náuseas e vômitos",
      "Risco de sangramento gastrointestinal",
      "Tontura",
      "Reações de hipersensibilidade (broncoespasmo)"
    ],
    "doseUsualReferencia": "VO: 100 mg a 200 mg ao dia, fracionados. EV: 100 mg a cada 12 horas. IM: 100 mg uma ou duas vezes ao dia.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "EV: Reconstituir o frasco-ampola de 100 mg (pó liofilizado) com 5 mL de diluente próprio ou água para injeção. Em seguida, diluir em 100 mL de SF 0,9% ou SG 5%. Infundir em 20 minutos. IM: Injetar lentamente por via intramuscular profunda no glúteo.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A solução reconstituída deve ser protegida da luz se não for administrada imediatamente.",
    "cuidadosRapidosEnfermagem": [
      "Garantir administração EV diluída e lenta em pelo menos 20 minutos. Não infundir em bolus rápido.",
      "Monitorar queixas gástricas (azia, queimação, náuseas). Avaliar risco de sangramento oculto nas fezes em uso crônico.",
      "Evitar a injeção IM em locais superficiais para prevenir dor intensa e formação de abscessos estéreis.",
      "Cuidado em pacientes asmáticos (risco de broncoespasmo induzido por AINEs)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Profissional Profenid (Sanofi) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Profissional Profenid",
      "dose": "DailyMed/NIH - Ketoprofen",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 300,
      "observacao": "Dose máxima diária de 300mg. Contraindicado em casos de úlcera péptica ativa, insuficiência renal grave e histórico de asma induzida por AINEs."
    }
  },
  {
    "id": "codeina",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Codeína",
    "nomesComerciais": [
      "Codaten",
      "Belacodid",
      "Codein"
    ],
    "indicacaoResumo": "Analgésico opioide indicado para o alívio de dores moderadas a severas e alívio da tosse seca (antitussígeno).",
    "efeitosAdversosPrincipais": [
      "Constipação intestinal marcada",
      "Sonolência e sedação",
      "Náuseas e vômitos",
      "Tontura",
      "Depressão respiratória (raro em doses usuais)"
    ],
    "doseUsualReferencia": "VO: 30 mg a 60 mg a cada 4 ou 6 horas conforme necessidade. Dose máxima: 360 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar o comprimido com um copo de água, de preferência com alimentos para mitigar náuseas.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente a aumentar a ingestão de líquidos e fibras, pois a constipação é um efeito colateral extremamente comum e precoce do uso de codeína.",
      "Monitorar o estado de alerta e padrão respiratório, especialmente em idosos e doentes respiratórios crônicos (DPOC, asma).",
      "Auxiliar na deambulação para prevenir quedas decorrentes de tontura e sonolência.",
      "A codeína é um pró-fármaco que exige metabolização pela enzima CYP2D6 para se transformar em morfina; metabolizadores rápidos podem ter reações exacerbadas, enquanto metabolizadores lentos podem não ter efeito analgésico."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Codein (Cristália) e Portaria 344/98 MS",
    "fontesClinicas": {
      "indicacao": "Bula Codein",
      "dose": "DailyMed/NIH - Codeine sulfate tablet",
      "vias": "Bula profissional",
      "altoRisco": "Alerta da FDA sobre metabólitos rápidos e portaria 344/98 de controle especial"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 1,
      "maxDiariaMg": 360,
      "observacao": "Dose pediátrica usual: 0,5 a 1 mg/kg/dose a cada 4-6h. Contraindicado em menores de 12 anos para dor e menores de 18 anos após tonsilectomia."
    }
  },
  {
    "id": "nalbufina",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Nalbufina",
    "nomesComerciais": [
      "Nubain",
      "Nalbufina"
    ],
    "indicacaoResumo": "Analgésico opioide agonista-antagonista indicado para dores moderadas a graves, analgesia obstétrica e pré-anestesia.",
    "efeitosAdversosPrincipais": [
      "Sedação e sonolência importantes",
      "Sudorese profusa",
      "Cefaleia e tontura",
      "Náuseas e vômitos",
      "Boca seca"
    ],
    "doseUsualReferencia": "EV/IM/SC: 10 mg a 20 mg a cada 3 ou 6 horas. Dose máxima individual de 20 mg e diária de 160 mg.",
    "viasAdministracao": [
      "EV",
      "IM",
      "SC"
    ],
    "preparoDiluicao": "EV Direto: Injetar lentamente em pelo menos 2 a 3 minutos. IM/SC: Administrar de forma direta pura.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "Garantir administração EV lenta para reduzir náuseas e vômitos imediatos e minimizar sedação abrupta.",
      "Monitorar Frequência Respiratória e saturação de O2 (embora a nalbufina tenha efeito teto para depressão respiratória, a monitoração é indispensável).",
      "ALERTA CRÍTICO: Em pacientes fisicamente dependentes de opioides puros (como morfina, fentanil ou metadona), a nalbufina pode precipitar uma síndrome de abstinência aguda devido ao seu efeito antagonista parcial nos receptores mu.",
      "Instalar grades no leito e auxiliar na mobilização devido ao risco de sonolência e tonturas."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Nubain (Cristália) e Portaria 344/98 MS",
    "fontesClinicas": {
      "indicacao": "Bula Nubain",
      "dose": "DailyMed/NIH - Nalbuphine hydrochloride injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 160,
      "observacao": "Dose usual: 10-20mg a cada 3-6h. Monitorar depressão respiratória. Dose máxima individual de 20mg. Ajustar conforme resposta clínica."
    }
  },
  {
    "id": "metadona",
    "grupo": "Analgésicos e antitérmicos",
    "nomeFarmaco": "Metadona",
    "nomesComerciais": [
      "Mytedom",
      "Metadon",
      "Metadona"
    ],
    "indicacaoResumo": "Analgésico opioide sintético potente indicado para dor crônica severa e tratamento de desintoxicação de adictos em opioides.",
    "efeitosAdversosPrincipais": [
      "Depressão respiratória tardia",
      "Prolongamento do intervalo QT e torsades de pointes",
      "Constipação crônica severa",
      "Sonolência e confusão mental",
      "Hipotensão postural"
    ],
    "doseUsualReferencia": "VO/EV/SC: 2,5 mg a 10 mg a cada 8 ou 12 horas. Iniciar com doses baixas.",
    "viasAdministracao": [
      "VO",
      "EV",
      "SC"
    ],
    "preparoDiluicao": "VO: Administrar com água. EV Direto: Injetar muito lentamente ao longo de 3 a 5 minutos. Infusão: Diluir em SF 0,9% ou SG 5%.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "ALERTA CRÍTICO DE SEGURANÇA: A metadona possui meia-vida plasmática extremamente longa (até 59 horas) que excede muito a duração do seu efeito analgésico (6-8 horas). Isso gera um alto risco de acúmulo sistêmico com sonolência progressiva, hipotensão e depressão respiratória fatal dias após o início do tratamento. Avaliar o padrão respiratório e estado de consciência antes de cada dose.",
      "ALERTA CARDÍACO: Pode causar prolongamento do intervalo QT e arritmia torsades de pointes. Monitorar ECG basal e periódico.",
      "Iniciar protocolo profilático de constipação intestinal (laxantes) desde o primeiro dia de uso contínuo."
    ],
    "altoRisco": true,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Mytedom (Cristália), Diretrizes de Dor da OMS e Recomendações ISMP",
    "fontesClinicas": {
      "indicacao": "Bula Mytedom",
      "dose": "DailyMed/NIH - Methadone hydrochloride",
      "vias": "Bula profissional",
      "altoRisco": "ISMP - Opioides de alto risco / Alerta FDA sobre prolongamento QT por metadona"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 120,
      "observacao": "Ajustar dose individualmente. Risco de prolongamento do intervalo QT e depressão respiratória. Iniciar com doses baixas e titular lentamente."
    }
  },
  {
    "id": "diclofenaco",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Diclofenaco",
    "nomesComerciais": [
      "Voltaren",
      "Cataflam",
      "Biofenac",
      "Diclofenaco"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) indicado para dor aguda, processos inflamatórios, cólica renal e distúrbios musculoesqueléticos.",
    "efeitosAdversosPrincipais": [
      "Dor importante e necrose no local da injeção IM",
      "Dispepsia, náuseas e úlcera péptica",
      "Alteração da função renal",
      "Broncoespasmo",
      "Retenção de sódio e edemas"
    ],
    "doseUsualReferencia": "VO: 50 mg a 150 mg ao dia. IM: 75 mg uma ou duas vezes ao dia. EV: 75 mg infundidos lentamente.",
    "viasAdministracao": [
      "VO",
      "IM",
      "EV"
    ],
    "preparoDiluicao": "IM: USO EXCLUSIVO EM GLÚTEO PROFUNDO. Não aplicar em locais superficiais ou deltóide. EV: DILUIÇÃO OBRIGATÓRIA E TAMPONAMENTO. Diluir a ampola de 75 mg/3mL em 100 mL de SF 0,9% ou SG 5% previamente tamponado com 0,5 mL de Bicarbonato de Sódio a 8,4% (para elevar pH e evitar cristalização da droga). Infundir em 30 a 120 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%, desde que tamponado com bicarbonato para evitar precipitação. Não infundir diclofenaco EV sem diluição.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE VIA INTRAMUSCULAR: Administrar diclofenaco IM estritamente no quadrante superior externo do glúteo (região dorsoglútea ou ventroglútea) com agulha longa, utilizando a técnica de Z. A injeção superficial está associada a dor excruciante, necrose tecidual asséptica, abscesso local e lesão do nervo ciático. NUNCA aplicar no deltóide.",
      "ALERTA CRÍTICO DE VIA ENDOVENOSA: O diclofenaco é insolúvel em meio ácido e precipitará se diluído diretamente em soluções ácidas. Sempre adicionar 0,5 mL de Bicarbonato de Sódio a 8,4% ao frasco de 100 mL de SF/SG antes de colocar a ampola de diclofenaco.",
      "Avaliar a função renal e balanço hídrico (risco de insuficiência renal aguda em desidratados).",
      "Evitar o uso em coronariopatas graves (AINEs aumentam risco cardiovascular)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Voltaren (Novartis) e Manual de Injetáveis do Hospital das Clínicas da USP",
    "fontesClinicas": {
      "indicacao": "Bula Voltaren injetável",
      "dose": "DailyMed/NIH - Diclofenac sodium injection",
      "vias": "Bula profissional (Avisos de injeção glútea profunda)",
      "diluicao": "Guia de Tamponamento com Bicarbonato para Infusão EV de Diclofenaco"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 2,
      "maxDiariaMg": 150,
      "observacao": "Dose pediátrica usual: 0,5 a 2 mg/kg/dia divididos em 2-3 doses. Dose máxima diária de 150mg. Contraindicado em casos de insuficiência renal grave."
    }
  },
  {
    "id": "nimesulida",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Nimesulida",
    "nomesComerciais": [
      "Scaflam",
      "Nimesil",
      "Nisulid",
      "Nimesulida"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) indicado para dor aguda, inflamação e febre.",
    "efeitosAdversosPrincipais": [
      "Hepatotoxicidade grave (lesão hepática aguda fulminante)",
      "Dispepsia, náuseas e epigastralgia",
      "Cefaleia",
      "Retenção hídrica",
      "Urticária"
    ],
    "doseUsualReferencia": "VO: 50 mg a 100 mg a cada 12 horas, após as refeições. Limitar o uso ao menor tempo necessário.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar comprimidos com água. Gotas devem ser dosadas conforme peso.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA HEPÁTICA: A nimesulida possui alto potencial de causar hepatotoxicidade grave e hepatite fulminante de início súbito (o que levou à sua proibição em diversos países europeus). O tempo de uso continuado deve ser estritamente limitado a no máximo 7 a 15 dias. NUNCA administrar a pacientes com histórico de doença hepática ou alcoolismo.",
      "Orientar o paciente a suspender o uso imediatamente e procurar serviço de saúde se surgirem sinais de lesão hepática: icterícia (pele e olhos amarelos), urina escura (cor de chá), fezes claras, náuseas persistentes ou dor no quadrante superior direito do abdômen.",
      "Administrar sempre após as refeições para mitigar danos e irritação à mucosa gástrica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Alertas sanitários da ANVISA, EMEA (Europa) e Bula Scaflam (Eurofarma)",
    "fontesClinicas": {
      "indicacao": "Bula Scaflam",
      "dose": "Monografia Nimesulida - Bulário ANVISA",
      "vias": "Bula profissional",
      "altoRisco": "Alertas da Agência Europeia de Medicamentos (EMA) sobre restrições de uso devido à hepatotoxicidade"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 5,
      "maxDiariaMg": 200,
      "observacao": "Dose pediátrica: 5mg/kg/dose, 2x ao dia. Uso restrito a curto prazo. Contraindicado em menores de 12 anos e pacientes com insuficiência hepática."
    }
  },
  {
    "id": "naproxeno",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Naproxeno",
    "nomesComerciais": [
      "Flanax",
      "Naprosyn",
      "Naproxeno"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) para dor musculoesquelética, artrite e processos inflamatórios.",
    "efeitosAdversosPrincipais": [
      "Irritação gástrica e dispepsia",
      "Dor de cabeça e tontura",
      "Zumbido no ouvido",
      "Elevação da PA",
      "Piora da função renal"
    ],
    "doseUsualReferencia": "VO: 250 mg a 500 mg a cada 12 horas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar os comprimidos com água e preferencialmente com alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Possui meia-vida mais longa que outros AINEs, permitindo doses a cada 12 horas. Monitorar PA antes do início.",
      "Orientar a relatar fezes escuras ou dor epigástrica persistente.",
      "Evitar em idosos, pois o risco de sangramento gástrico silencioso é maior.",
      "Monitorar a função renal em usuários crônicos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Flanax (Bayer) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Flanax",
      "dose": "DailyMed/NIH - Naproxen sodium tablet",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 5,
      "maxMgKg": 10,
      "maxDiariaMg": 1250,
      "observacao": "Dose pediátrica usual: 5-10 mg/kg/dia divididos em 2 tomadas. Dose máxima diária em adultos: 1250 mg. Contraindicado em casos de úlcera péptica."
    }
  },
  {
    "id": "tenoxicam",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Tenoxicam",
    "nomesComerciais": [
      "Tebilon",
      "Tilatil",
      "Tenoxicam"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) indicado para artrite, artrose e dor pós-operatória.",
    "efeitosAdversosPrincipais": [
      "Dispepsia e azia",
      "Náuseas",
      "Diarreia",
      "Tontura",
      "Cefaleia"
    ],
    "doseUsualReferencia": "VO/EV/IM: 20 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar o comprimido com água. EV Direto: Reconstituir o frasco-ampola de 20 mg ou 40 mg com o diluente próprio (2 mL de água para injeção) e administrar em 1 a 2 minutos. IM: Injetar a solução reconstituída profundamente na musculatura.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5% para infusões curtas se diluído adicionalmente.",
    "cuidadosRapidosEnfermagem": [
      "Garantir a reconstituição completa do liofilizado. A solução deve ficar límpida.",
      "Controlar a queixa de dor epigástrica. Evitar o uso crônico continuado sem protetor gástrico.",
      "Evitar a injeção IM em locais de fácil compressão vascular.",
      "Orientar o paciente a relatar zumbidos nos ouvidos ou alterações visuais."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tilatil (Roche) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Tilatil",
      "dose": "Monografia Tenoxicam - Bulário ANVISA",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Drug Guide"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Dose única diária de 20mg. O uso em pediatria não é recomendado devido à falta de estudos de segurança e eficácia estabelecidos."
    }
  },
  {
    "id": "meloxicam",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Meloxicam",
    "nomesComerciais": [
      "Movatec",
      "Melocox",
      "Meloxicam"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) indicado para osteoartrite, artrite reumatoide e espondilite anquilosante.",
    "efeitosAdversosPrincipais": [
      "Dor de cabeça",
      "Dispepsia e cólica abdominal",
      "Prurido e erupção cutânea",
      "Tontura e sonolência leve",
      "Edema periférico"
    ],
    "doseUsualReferencia": "VO: 7,5 mg a 15 mg uma vez ao dia. IM: 15 mg uma vez ao dia (limitar via IM a no máximo 3 dias).",
    "viasAdministracao": [
      "VO",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar com água, preferencialmente após refeições. IM: Injetar profundamente em músculo grande (glúteo). NUNCA administrar por via endovenosa.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "A apresentação injetável do meloxicam é exclusiva para uso IM. Incompatível com via EV.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE VIA: Meloxicam injetável é estritamente para via intramuscular profunda. A injeção EV pode causar danos vasculares e reações alérgicas severas.",
      "A via IM deve ser limitada a no máximo 3 dias de tratamento; se necessário continuar, migrar para a via oral.",
      "Monitorar a pressão arterial (AINEs tendem a descompensar o controle hipertensivo por retenção de sódio).",
      "Monitorar queixas de pirose (azia)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Movatec (Boehringer Ingelheim) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Movatec",
      "dose": "DailyMed/NIH - Meloxicam",
      "vias": "Bula profissional (Restrição IM)",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 15,
      "observacao": "Dose máxima diária de 15 mg. Via IM restrita a no máximo 3 dias. Contraindicado em casos de insuficiência renal grave e histórico de úlcera péptica."
    }
  },
  {
    "id": "celecoxibe",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Celecoxibe",
    "nomesComerciais": [
      "Celebra",
      "Coxtral",
      "Celecoxibe"
    ],
    "indicacaoResumo": "AINE inibidor seletivo da COX-2 indicado para alívio de dor aguda, osteoartrite e artrite reumatoide.",
    "efeitosAdversosPrincipais": [
      "Dispepsia leve",
      "Diarreia ou constipação",
      "Hipertensão arterial",
      "Edema periférico",
      "Risco de eventos cardiovasculares (trombose, infarto) em uso crônico"
    ],
    "doseUsualReferencia": "VO: 100 mg a 200 mg uma ou duas vezes ao dia. Dose máxima: 400 mg/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Pode ser ingerido com ou sem alimentos.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Como inibidor seletivo da COX-2, causa menos lesão e sangramento gastrointestinal que AINEs não seletivos, porém o risco cardiovascular (IAM, AVC) é mantido ou aumentado.",
      "Monitorar a pressão arterial periodicamente.",
      "Contraindicado em pacientes com insuficiência cardíaca congestiva severa, doença arterial coronariana estabelecida ou insuficiência renal avançada.",
      "Investigar alergia prévia a sulfonamidas (celecoxibe possui estrutura sulfonamídica)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Celebra (Pfizer) e Alertas Cardiovasculares do FDA/ANVISA",
    "fontesClinicas": {
      "indicacao": "Bula Celebra",
      "dose": "DailyMed/NIH - Celecoxib capsule",
      "vias": "Bula profissional",
      "altoRisco": "Alerta da FDA sobre AINEs seletivos da COX-2 e risco cardiovascular"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 400,
      "observacao": "Uso não recomendado em pediatria (<18 anos). Em adultos, utilizar a menor dose eficaz pelo menor tempo possível devido ao risco cardiovascular."
    }
  },
  {
    "id": "piroxicam",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Piroxicam",
    "nomesComerciais": [
      "Feldene",
      "Pirox",
      "Piroxicam"
    ],
    "indicacaoResumo": "Anti-inflamatório não esteroidal (AINE) de longa ação indicado para osteoartrite, artrite reumatoide e gota aguda.",
    "efeitosAdversosPrincipais": [
      "Alto risco de toxicidade e sangramento gastrointestinal",
      "Náuseas e vômitos",
      "Tontura e cefaleia",
      "Retenção hídrica",
      "Reações dermatológicas graves (erupções vesiculares)"
    ],
    "doseUsualReferencia": "VO: 10 mg a 20 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar o comprimido com água, preferencialmente durante ou após refeições.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO EM IDOSOS: O piroxicam possui meia-vida biológica muito longa e está associado a uma incidência muito elevada de sangramento gastrointestinal grave e úlceras, principalmente na população idosa. Evitar o uso em geriatria (critérios de Beers) ou utilizar associado a um protetor gástrico.",
      "Monitorar queixas de azia ou sangramentos visíveis (melena ou vômito em borra de café).",
      "Suspender o uso diante do aparecimento de reações cutâneas inexplicadas.",
      "Avaliar periodicamente a função renal."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Feldene (Pfizer) e Critérios de Beers",
    "fontesClinicas": {
      "indicacao": "Bula Feldene",
      "dose": "DailyMed/NIH - Piroxicam capsule",
      "vias": "Bula profissional",
      "altoRisco": "Critérios de Beers - Riscos elevados de hemorragias gastrointestinais em idosos"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Uso restrito a adultos. Dose máxima diária de 20 mg. Contraindicado em pediatria, insuficiência renal grave e histórico de úlcera péptica."
    }
  },
  {
    "id": "acido-acetilsalicilico",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Ácido acetilsalicílico",
    "nomesComerciais": [
      "Aspirina",
      "Melhoral",
      "AAS 500mg"
    ],
    "indicacaoResumo": "Analgesia, antipirese e tratamento anti-inflamatório na febre reumática e artrite reumatoide.",
    "efeitosAdversosPrincipais": [
      "Irritação gástrica intensa e sangramento",
      "Zumbido nos ouvidos e perda auditiva temporária (sintoma de salicilismo)",
      "Reação alérgica (asma induzida por AAS)",
      "Síndrome de Reye (em crianças)"
    ],
    "doseUsualReferencia": "VO: 500 mg a 1.000 mg a cada 4 ou 6 horas. Dose máxima: 4 g/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente após as refeições ou com leite para reduzir irritação gástrica.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO EM PEDIATRIA: Contraindicado o uso de ácido acetilsalicílico em crianças e adolescentes para tratamento de febre associada a infecções virais (como gripe ou varicela) devido ao risco da Síndrome de Reye (uma encefalopatia grave e degeneração gordurosa hepática aguda com alta mortalidade).",
      "Monitorar sinais de salicilismo (intoxicação por salicilato): zumbido no ouvido, perda auditiva, hiperventilação, confusão mental.",
      "Suspender o uso de 5 a 7 dias antes de procedimentos cirúrgicos planejados pelo risco de sangramento.",
      "Sempre administrar com alimentos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Aspirina (Bayer) e Diretrizes Pediátricas CDC/OMS",
    "fontesClinicas": {
      "indicacao": "Bula Aspirina",
      "dose": "DailyMed/NIH - Aspirin tablet",
      "vias": "Bula profissional",
      "altoRisco": "Alerta sobre Síndrome de Reye em pediatria"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 4000,
      "observacao": "Contraindicado em crianças e adolescentes com suspeita de infecção viral (risco de Síndrome de Reye). Dose máxima diária de 4g."
    }
  },
  {
    "id": "indometacina",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Indometacina",
    "nomesComerciais": [
      "Indocid",
      "Indometacina"
    ],
    "indicacaoResumo": "AINE potente indicado para artrite reumatoide grave, gota aguda, espondilite e fechamento farmacológico do canal arterial em prematuros.",
    "efeitosAdversosPrincipais": [
      "Cefaleia frontal intensa (muito comum)",
      "Úlcera péptica e sangramento digestivo",
      "Hipotensão ou retenção hídrica severa",
      "Toxicidade renal e hepática",
      "Tontura e zumbido"
    ],
    "doseUsualReferencia": "VO: 25 mg a 50 mg duas a três vezes ao dia. Neonatologia (fechamento de canal arterial): EV doses rigorosamente baseadas em mcg/kg por protocolo de UTI neonatal.",
    "viasAdministracao": [
      "VO",
      "Retal",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar comprimidos ou cápsulas com alimentos ou leite. EV (Neonatologia): Reconstituir o frasco específico com água para injeção ou SF 0,9% para concentração de 0,5 a 1 mg/mL. Injetar de forma muito lenta em no mínimo 20-30 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Não misturar com outras drogas.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO EM NEONATOLOGIA (EV): A indometacina deve ser administrada sob monitoramento cardiorrespiratório contínuo em bomba de infusão na velocidade recomendada (nunca em bolus rápido). Monitorar rigorosamente o débito urinário do prematuro (risco de anúria/insuficiência renal aguda). Reter dose se diurese < 0,6 mL/kg/h.",
      "Cefaleia frontal persistente é um efeito adverso característico da indometacina VO, exigindo redução de dose ou suspensão se intensa.",
      "Monitorar ativamente eletrólitos e função renal.",
      "Evitar o uso em idosos devido à alta toxicidade gastrointestinal e no SNC."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Indocid (Merck) e Protocolos de UTI Neonatal",
    "fontesClinicas": {
      "indicacao": "Bula Indocid / Indocid PDA",
      "dose": "Neofax / DailyMed - Indomethacin injection",
      "vias": "Bula profissional (Cuidados em neonatologia)",
      "diluicao": "Manual de Diluição Neonatal"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 200,
      "observacao": "Dose máxima diária de 200mg. Em neonatologia, o uso é restrito a protocolos de UTI com dosagem baseada em idade gestacional (mcg/kg)."
    }
  },
  {
    "id": "etoricoxibe",
    "grupo": "Anti-inflamatórios",
    "nomeFarmaco": "Etoricoxibe",
    "nomesComerciais": [
      "Arcoxia",
      "Etoricoxibe"
    ],
    "indicacaoResumo": "AINE inibidor altamente seletivo da COX-2 indicado para controle da dor e inflamação na osteoartrite, artrite reumatoide e dor pós-operatória de cirurgia odontológica.",
    "efeitosAdversosPrincipais": [
      "Hipertensão arterial severa e de difícil controle",
      "Cefaleia e tontura",
      "Edema periférico",
      "Risco cardiovascular elevado (trombose, IAM, AVC)"
    ],
    "doseUsualReferencia": "VO: 60 mg a 120 mg uma vez ao dia, conforme indicação e gravidade da dor.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Engolir com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CARDIOVASCULAR E DE PA: Dentre os inibidores da COX-2, o etoricoxibe está fortemente associado a picos de hipertensão arterial grave de início rápido. Monitorar a PA antes de iniciar o tratamento e periodicamente durante o uso. Contraindicado em hipertensos cuja PA esteja descontrolada (PAS > 140 mmHg ou PAD > 90 mmHg).",
      "Orientar o paciente a relatar dor torácica, falta de ar, edema assimétrico de pernas ou fraqueza súbita unilateral.",
      "Utilizar pelo menor tempo necessário e na menor dose eficaz."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Arcoxia (Organon) e Alertas Cardiovasculares das Diretrizes da SBC",
    "fontesClinicas": {
      "indicacao": "Bula Arcoxia",
      "dose": "Consensos da Sociedade Brasileira de Cardiologia sobre uso de AINEs",
      "vias": "Bula profissional",
      "altoRisco": "Alertas regulatórios sobre risco cardiovascular e contraindicação em hipertensos descompensados"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 120,
      "observacao": "Uso não recomendado em menores de 16 anos. Dose máxima diária de 120mg para dor pós-operatória e 60mg para osteoartrite. Contraindicado em cardiopatas."
    }
  },
  {
    "id": "clonazepam",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Clonazepam",
    "nomesComerciais": [
      "Rivotril",
      "Clonotril",
      "Clonazepam"
    ],
    "indicacaoResumo": "Benzodiazepínico indicado para crises epilépticas, transtornos de ansiedade, síndrome do pânico e fobia social.",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Comprometimento da coordenação motora (ataxia)",
      "Prejuízo de memória (amnésia anterógrada)",
      "Risco alto de dependência e tolerância",
      "Risco de quedas em idosos"
    ],
    "doseUsualReferencia": "VO: 0,5 mg a 6 mg ao dia, divididos ou em dose única ao deitar. Gotas: 2,5 mg/mL.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Gotas: Administrar diluído em um pouco de água. NUNCA gotejar direto na boca do paciente.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE SEGURANÇA: Risco acentuado de dependência física e psíquica em uso prolongado. A interrupção abrupta de doses elevadas pode precipitar uma síndrome de abstinência grave com crises convulsivas, delírio e agitação psicomotora. O desmame deve ser lento e supervisionado.",
      "Garantir proteção contra quedas (grades no leito e auxílio para deambulação), especialmente em idosos hospitalizados, que apresentam sensibilidade aumentada aos efeitos sedativos.",
      "Gotas: gotejar com o frasco na vertical. Diluir as gotas prescritas em aproximadamente 20 a 50 mL de água.",
      "Monitorar a ocorrência de depressão do SNC e orientar a não ingerir álcool ou associar outros sedativos."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Rivotril (Roche) e Portaria 344/98 MS",
    "fontesClinicas": {
      "indicacao": "Bula Rivotril comprimidos e gotas",
      "dose": "DailyMed/NIH - Clonazepam",
      "vias": "Bula profissional",
      "altoRisco": "Alerta da ANVISA sobre substâncias psicotrópicas controladas"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Dose inicial pediátrica usual: 0,01-0,03 mg/kg/dia. Dose máxima diária de 20mg. Ajustar dose em idosos e pacientes com insuficiência hepática."
    }
  },
  {
    "id": "haloperidol",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Haloperidol",
    "nomesComerciais": [
      "Haldol",
      "Haldol Decanoato",
      "Haloperidol"
    ],
    "indicacaoResumo": "Antipsicótico típico indicado para esquizofrenia, estados de agitação psicomotora aguda, delírio e controle de tiques.",
    "efeitosAdversosPrincipais": [
      "Sintomas extrapiramidais severos (acatisia, distonias agudas)",
      "Prolongamento do intervalo QT (especialmente via EV)",
      "Síndrome Neuroléptica Maligna (rigidez, febre alta, instabilidade autonômica)",
      "Sedação e hipotensão postural",
      "Discinesia tardia"
    ],
    "doseUsualReferencia": "VO: 1 mg a 15 mg ao dia. IM (Agitação aguda): 2 mg a 10 mg. IM (Decanoato - liberação lenta): 50 mg a 150 mg mensal. EV: Reservado para terapia intensiva (off-label) sob monitoramento.",
    "viasAdministracao": [
      "VO",
      "IM",
      "EV"
    ],
    "preparoDiluicao": "VO: Administrar gotas ou comprimidos com água. IM: Injetar profundamente. O Decanoato é oleoso e de ação prolongada, deve ser injetado estritamente por via IM profunda (nunca EV). EV: Diluir em SG 5% ou SF 0,9% e infundir lentamente.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Haldol Decanoato (oleoso) NUNCA deve ser administrado EV.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE REAÇÃO EXTRAPIRAMIDAL: Monitorar ativamente sinais extrapiramidais agudos: espasmo muscular do pescoço (torcicolo), caretas, dificuldade de falar, crise oculógira. Notificar o médico imediatamente para administração de anticolinérgicos (ex: biperideno).",
      "ALERTA CRÍTICO DE VIA (DECANOATO): Diferenciar rigorosamente o Haloperidol simples (solução aquosa para uso imediato VO/IM/EV) do Haloperidol Decanoato (veículo oleoso de liberação prolongada, de uso estritamente IM profundo). A injeção EV acidental de Decanoato causa embolia oleosa pulmonar grave e morte.",
      "ALERTA DE INFUSÃO EV: A via EV de haloperidol (comum em delirium de UTI) está associada a alto risco de prolongamento do intervalo QT e torsades de pointes. Exige monitoramento contínuo de ECG.",
      "Monitorar febre inexplicada, rigidez muscular extrema e flutuação de PA (indicações da Síndrome Neuroléptica Maligna - emergência médica com suspensão imediata da droga)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Haldol / Haldol Decanoato (Janssen-Cilag) e Alertas da FDA sobre QT",
    "fontesClinicas": {
      "indicacao": "Bula Haldol",
      "dose": "DailyMed/NIH - Haloperidol injection",
      "vias": "Bula profissional (Proibição EV do decanoato)",
      "altoRisco": "Alerta regulatório sobre Síndrome Neuroléptica Maligna e prolongamento QT"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 100,
      "observacao": "Dose máxima diária usual de 100mg. Monitorar intervalo QT e risco de sintomas extrapiramidais. Uso EV requer monitoramento cardíaco contínuo."
    }
  },
  {
    "id": "risperidona",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Risperidona",
    "nomesComerciais": [
      "Risperdal",
      "Viverdal",
      "Risperidona"
    ],
    "indicacaoResumo": "Antipsicótico atípico indicado para esquizofrenia, mania aguda no transtorno bipolar e irritabilidade no autismo.",
    "efeitosAdversosPrincipais": [
      "Ganho de peso e síndrome metabólica",
      "Hiperprolactinemia (galactorreia, ginecomastia)",
      "Sonolência e fadiga",
      "Hipotensão ortostática",
      "Sintomas extrapiramidais leves a moderados"
    ],
    "doseUsualReferencia": "VO: 1 mg a 6 mg ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Solução oral: administrar com auxílio da pipeta dosadora inclusa na embalagem, misturando opcionalmente com água, suco ou leite.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar ativamente alterações de peso, perfil lipídico e glicemia do paciente, devido ao risco elevado de desenvolvimento de síndrome metabólica.",
      "Orientar o paciente a levantar-se lentamente da cama/cadeira para evitar episódios de hipotensão ortostática e tontura.",
      "Investigar sinais de galactorreia ou irregularidade menstrual nas mulheres e ginecomastia nos homens pelo aumento de prolactina.",
      "Auxiliar na administração da solução oral utilizando o dosador e evitar misturar a solução em chás (pode haver incompatibilidade)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Risperdal (Janssen) e diretrizes de Psiquiatria ABP",
    "fontesClinicas": {
      "indicacao": "Bula Risperdal",
      "dose": "DailyMed/NIH - Risperidone tablet/solution",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 16,
      "observacao": "Dose máxima diária de 16mg. Em pediatria, iniciar com doses baixas (0,01-0,05 mg/kg/dia) e titular conforme resposta clínica e tolerabilidade."
    }
  },
  {
    "id": "quetiapina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Quetiapina",
    "nomesComerciais": [
      "Seroquel",
      "Quetros",
      "Quetiapina"
    ],
    "indicacaoResumo": "Antipsicótico atípico para transtorno bipolar, esquizofrenia e adjuvante em depressão maior e insônia.",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e sedação",
      "Boca seca e constipação",
      "Ganho de peso substancial",
      "Hipotensão postural importante",
      "Dislipidemia"
    ],
    "doseUsualReferencia": "VO: 25 mg a 800 mg ao dia, conforme indicação clínica (doses mais baixas usadas para indução do sono).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Ingerir o comprimido inteiro sem mastigar ou triturar, de preferência à noite ou antes de deitar.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir rígido protocolo antiqueda no ambiente hospitalar. A quetiapina provoca forte sedação e hipotensão ortostática, gerando risco de queda logo após o paciente se levantar.",
      "Orientar o uso à noite para otimizar o padrão de sono do paciente e diminuir a sonolência diurna.",
      "Acompanhar circunferência abdominal e peso corporal em uso crônico.",
      "Monitorar queixas de constipação crônica e incentivar a ingestão de água."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Seroquel (AstraZeneca) e Critérios de Beers",
    "fontesClinicas": {
      "indicacao": "Bula Seroquel",
      "dose": "DailyMed/NIH - Quetiapine fumarate tablet",
      "vias": "Bula profissional",
      "altoRisco": "Critérios de Beers - Restrições para idosos pelo risco de sedação/quedas"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 800,
      "observacao": "Ajustar dose conforme indicação clínica. Iniciar com doses baixas e titular gradualmente para evitar hipotensão ortostática e sedação excessiva."
    }
  },
  {
    "id": "amitriptilina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Amitriptilina",
    "nomesComerciais": [
      "Tryptanol",
      "Amitril",
      "Amitriptilina"
    ],
    "indicacaoResumo": "Antidepressivo tricíclico indicado para depressão, dor neuropática crônica, profilaxia de enxaqueca e fibromialgia.",
    "efeitosAdversosPrincipais": [
      "Efeitos anticolinérgicos marcados (boca seca, constipação, retenção urinária)",
      "Sonolência e sedação severas",
      "Visão turva",
      "Taquicardia e risco de arritmias",
      "Hipotensão ortostática acentuada"
    ],
    "doseUsualReferencia": "VO: 10 mg a 150 mg ao dia, em dose única preferencialmente à noite.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Ingerir o comprimido com água à noite.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO EM IDOSOS: Altamente inadequada para a população idosa (Critérios de Beers). O forte bloqueio colinérgico provoca alta taxa de delírio, retenção urinária aguda ( HPB), constipação intestinal severa, glaucoma agudo e quedas graves devido a hipotensão ortostática e sedação.",
      "Orientar o paciente a levantar-se por etapas (sentar no leito antes de ficar de pé) para evitar síncope.",
      "Sugerir medidas para boca seca: mastigar goma de mascar sem açúcar ou chupar gelo picado.",
      "Monitorar a eliminação urinária diária."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tryptanol (Aspen) e Critérios de Beers",
    "fontesClinicas": {
      "indicacao": "Bula Tryptanol",
      "dose": "DailyMed/NIH - Amitriptyline hydrochloride",
      "vias": "Bula profissional",
      "altoRisco": "Critérios de Beers - Riscos graves de toxicidade anticolinérgica em geriatria"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 150,
      "observacao": "Dose máxima diária de 150mg. Iniciar com doses baixas e titular gradualmente. Contraindicado em pacientes com infarto do miocárdio recente."
    }
  },
  {
    "id": "fluoxetina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Fluoxetina",
    "nomesComerciais": [
      "Prozac",
      "Daforin",
      "Verotina",
      "Fluoxetina"
    ],
    "indicacaoResumo": "Antidepressivo inibidor seletivo da recaptação de serotonina (ISRS) para depressão, transtorno obsessivo-compulsivo (TOC), bulimia nervosa e transtorno disfórico pré-menstrual.",
    "efeitosAdversosPrincipais": [
      "Insônia e agitação",
      "Náuseas e diarreia",
      "Perda de apetite e peso",
      "Cefaleia",
      "Disfunção sexual"
    ],
    "doseUsualReferencia": "VO: 20 mg a 80 mg ao dia, pela manhã.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Gotas ou comprimidos devem ser tomados com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE ADMINISTRAÇÃO: Administrar fluoxetina preferencialmente pela manhã. Por ser um fármaco com perfil estimulante do SNC, o uso no período vespertino/noturno está fortemente associado a quadros de insônia grave e agitação.",
      "Orientar o paciente de que os efeitos terapêuticos na depressão demoram de 2 a 4 semanas para se iniciar.",
      "Monitorar o peso corporal e queixas de falta de apetite.",
      "Observar sinais de ideação suicida no início da terapia, especialmente em pacientes jovens."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Prozac (Eli Lilly) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Prozac",
      "dose": "DailyMed/NIH - Fluoxetine capsule/solution",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 80,
      "observacao": "Dose máxima diária de 80mg. Em pediatria (acima de 8 anos), iniciar com 10mg/dia. Ajustar dose em pacientes com insuficiência hepática."
    }
  },
  {
    "id": "sertralina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Sertralina",
    "nomesComerciais": [
      "Zoloft",
      "Assert",
      "Tolrest",
      "Sertralina"
    ],
    "indicacaoResumo": "Antidepressivo ISRS indicado para depressão, TOC, pânico, estresse pós-traumático e fobia social.",
    "efeitosAdversosPrincipais": [
      "Náuseas e diarreia (frequentes no início)",
      "Cefaleia",
      "Insônia ou sonolência",
      "Disfunção sexual",
      "Boca seca"
    ],
    "doseUsualReferencia": "VO: 50 mg a 200 mg uma vez ao dia (pela manhã ou à noite).",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente com alimentos (melhora a tolerância gástrica e reduz náuseas).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Administrar preferencialmente junto com uma refeição para minimizar as náuseas e desconforto gastrointestinal iniciais.",
      "Monitorar eletrólitos, especialmente em idosos (ISRSs podem induzir hiponatremia por SIADH).",
      "Observar sinais da Síndrome Serotoninérgica (febre, agitação, tremores, mioclonias, diarreia e sudorese) caso associado a outros serotoninérgicos.",
      "Não interromper o uso abruptamente."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Zoloft (Viatris) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Zoloft",
      "dose": "DailyMed/NIH - Sertraline hydrochloride",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 200,
      "observacao": "Dose inicial usual de 50mg/dia. Em pediatria (TOC, 6-17 anos), iniciar com 25mg/dia. Ajustes devem ser graduais com intervalo mínimo de 1 semana."
    }
  },
  {
    "id": "escitalopram",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Escitalopram",
    "nomesComerciais": [
      "Lexapro",
      "Exodus",
      "Reconter",
      "Escitalopram"
    ],
    "indicacaoResumo": "Antidepressivo ISRS indicado para transtorno depressivo maior, pânico, ansiedade generalizada e TOC.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Cefaleia",
      "Insônia ou sonolência",
      "Disfunção sexual",
      "Sudorese aumentada"
    ],
    "doseUsualReferencia": "VO: 10 mg a 20 mg uma vez ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Administrar independente das refeições, preferencialmente no mesmo horário.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Geralmente apresenta perfil de tolerabilidade melhor que a fluoxetina e sertralina.",
      "Gotas orais: misturar com água, suco ou leite antes de administrar.",
      "Monitorar a eficácia clínica na redução da ansiedade.",
      "Atenção ao risco de hiponatremia em idosos."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Lexapro (Lundbeck) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Lexapro",
      "dose": "DailyMed/NIH - Escitalopram oxalate",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 20,
      "observacao": "Dose máxima diária de 20mg. Em idosos ou pacientes com insuficiência hepática, a dose máxima recomendada é de 10mg ao dia."
    }
  },
  {
    "id": "carbamazepina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Carbamazepina",
    "nomesComerciais": [
      "Tegretol",
      "Tegretol CR",
      "Carbamazepina"
    ],
    "indicacaoResumo": "Anticonvulsivante e estabilizador de humor indicado para crises epilépticas, transtorno bipolar e neuralgia do trigêmeo.",
    "efeitosAdversosPrincipais": [
      "Sonolência e tontura",
      "Ataxia (desequilíbrio)",
      "Reações cutâneas graves (Síndrome de Stevens-Johnson)",
      "Leucopenia e anemia aplásica",
      "Hiponatremia por SIADH"
    ],
    "doseUsualReferencia": "VO: 200 mg a 1.200 mg ao dia, fracionados em 2 a 4 tomadas. Formulações CR (liberação controlada): 1 a 2x/dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Ingerir os comprimidos durante ou após as refeições. Formulações de liberação modificada (Tegretol CR) não devem ser mastigadas ou trituradas.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DERMATOLÓGICO: A carbamazepina pode causar reações de hipersensibilidade cutânea graves e potencialmente fatais, como Síndrome de Stevens-Johnson (SSJ) e Necrólise Epidérmica Tóxica (NET), especialmente em portadores do alelo HLA-B*1502 (comum em populações de origem asiática). Suspender imediatamente a medicação e notificar o médico se surgirem lesões de pele ou descamação da mucosa.",
      "Monitorar hemograma completo periodicamente devido ao risco de aplasia medular grave ou leucopenia severa.",
      "Controlar sódio sérico (risco de hiponatremia por secreção inapropriada de ADH).",
      "Atentar para interações medicamentosas múltiplas: a carbamazepina é um potente indutor do CYP3A4, reduzindo drasticamente a eficácia de outros medicamentos (como anticoncepcionais, anticoagulantes e antirretrovirais)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Tegretol (Novartis) e Portaria 344/98 MS",
    "fontesClinicas": {
      "indicacao": "Bula Tegretol",
      "dose": "DailyMed/NIH - Carbamazepine",
      "vias": "Bula profissional",
      "altoRisco": "Alerta da FDA sobre triagem HLA-B*1502 e risco de Stevens-Johnson"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 35,
      "maxDiariaMg": 1600,
      "observacao": "Ajustar dose gradualmente. Monitorar níveis séricos (4-12 mcg/mL). Dose máxima diária pode variar conforme indicação clínica e tolerabilidade."
    }
  },
  {
    "id": "acido-valproico",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Ácido valproico",
    "nomesComerciais": [
      "Depakene",
      "Depakote",
      "Valpakene",
      "Ácido Valproico"
    ],
    "indicacaoResumo": "Anticonvulsivante de amplo espectro, estabilizador de humor (transtorno bipolar) e profilaxia de enxaqueca.",
    "efeitosAdversosPrincipais": [
      "Hepatotoxicidade grave",
      "Pancreatite aguda fatal",
      "Teratogenicidade severa (defeitos do tubo neural)",
      "Trombocitopenia e sangramentos",
      "Queda de cabelo (alopecia) e ganho de peso"
    ],
    "doseUsualReferencia": "VO: 15 mg/kg a 60 mg/kg ao dia. EV: Iniciar na mesma dose VO convertida ou infusão conforme protocolo.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar os comprimidos/cápsulas inteiros (especialmente Depakote entérico) com alimentos. EV: Diluir a dose em pelo menos 50 mL de SF 0,9% ou SG 5% e infundir em no mínimo 60 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Não infundir via EV em bolus rápido.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO TERATOGÊNICO: Altíssimo risco de malformações congênitas graves no feto (espinha bífida, defeitos craniofaciais). Contraindicado na gestação e em mulheres em idade fértil que não utilizem métodos contraceptivos altamente eficazes.",
      "Monitorar transaminases hepáticas e amilase/lipase (risco de hepatite medicamentosa severa e pancreatite aguda necrotizante).",
      "Controlar hemograma (risco de plaquetopenia marcada que predispoe a sangramentos).",
      "Monitorar valproemia sérica (faixa terapêutica de 50 a 100 mcg/mL)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Depakene / Depakote (Abbott) e Alertas de Teratogenicidade ANVISA/FDA",
    "fontesClinicas": {
      "indicacao": "Bula Depakene / Depakote",
      "dose": "DailyMed/NIH - Valproate sodium injection",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide (Alertas de pancreatite e hepatotoxicidade)"
    },
    "faixaDoseSegura": {
      "minMgKg": 15,
      "maxMgKg": 60,
      "maxDiariaMg": 3000,
      "observacao": "Dose máxima diária usual de 3000mg. Monitorar função hepática e níveis séricos. Em EV, administrar lentamente para evitar hipotensão."
    }
  },
  {
    "id": "levetiracetam",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Levetiracetam",
    "nomesComerciais": [
      "Keppra",
      "Antiep",
      "Levetiracetam"
    ],
    "indicacaoResumo": "Anticonvulsivante de amplo espectro indicado para crises mioclônicas, tônico-clônicas generalizadas e parciais.",
    "efeitosAdversosPrincipais": [
      "Sonolência e fadiga",
      "Alterações comportamentais (irritabilidade, hostilidade, agressividade)",
      "Tontura",
      "Cefaleia",
      "Anorexia"
    ],
    "doseUsualReferencia": "VO/EV: 500 mg a 1.500 mg a cada 12 horas. Dose máxima: 3.000 mg/dia.",
    "viasAdministracao": [
      "VO",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar os comprimidos inteiros com água. EV: Diluir a dose em 100 mL de SF 0,9% ou SG 5% e infundir em 15 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. A solução diluída é estável por 24h em temperatura ambiente.",
    "cuidadosRapidosEnfermagem": [
      "Monitorar ativamente alterações psiquiátricas e comportamentais (agressividade extrema, surtos de irritabilidade, ideação suicida).",
      "Garantir infusão EV lenta de 15 minutos em bomba de infusão. Nunca fazer em bolus rápido.",
      "Possui excelente perfil farmacocinético com poucas interações medicamentosas (não induz ou inibe enzimas hepáticas).",
      "Avaliar e ajustar a dose em pacientes com insuficiência renal."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Keppra (UCB Pharma) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Keppra",
      "dose": "DailyMed/NIH - Levetiracetam injection",
      "vias": "Bula profissional",
      "diluicao": "Manual de Diluição de Injetáveis"
    },
    "faixaDoseSegura": {
      "minMgKg": 10,
      "maxMgKg": 30,
      "maxDiariaMg": 3000,
      "observacao": "Dose pediátrica usual: 10-30mg/kg/dose a cada 12h. Ajustar dose em pacientes com insuficiência renal. Infusão EV deve ser feita em 15 minutos."
    }
  },
  {
    "id": "gabapentina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Gabapentina",
    "nomesComerciais": [
      "Neurontin",
      "Progresse",
      "Gabapentina"
    ],
    "indicacaoResumo": "Anticonvulsivante indicado principalmente para tratamento da dor neuropática crônica (neuralgia pós-herpética, neuropatia diabética) e crises parciais.",
    "efeitosAdversosPrincipais": [
      "Sonolência acentuada e fadiga",
      "Tontura e desequilíbrio (ataxia)",
      "Edema periférico de membros inferiores",
      "Nistagmo e visão dupla"
    ],
    "doseUsualReferencia": "VO: 300 mg a 3.600 mg ao dia, divididos em 3 tomadas diárias.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Cápsulas devem ser engolidas inteiras com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Orientar o paciente de que a sonolência e tonturas são frequentes no início do uso e tendem a regredir em 1 a 2 semanas. Recomenda-se iniciar com doses baixas e aumentar gradualmente.",
      "Atenção ao risco de quedas em idosos.",
      "Não suspender o uso de forma abrupta (risco de crise epiléptica de rebote ou piora da dor).",
      "Garantir intervalo máximo de 12 horas entre as tomadas para evitar perda do controle de crises."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Neurontin (Pfizer) e Diretrizes de Dor Neuropática da SBED",
    "fontesClinicas": {
      "indicacao": "Bula Neurontin",
      "dose": "DailyMed/NIH - Gabapentin",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 3600,
      "observacao": "Ajustar dose em pacientes com insuficiência renal. Iniciar com doses baixas e titular gradualmente para minimizar efeitos adversos (tontura, sonolência)."
    }
  },
  {
    "id": "pregabalina",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Pregabalina",
    "nomesComerciais": [
      "Lyrica",
      "Proleptol",
      "Insit",
      "Pregabalina"
    ],
    "indicacaoResumo": "Modulador de canais de cálcio indicado para dor neuropática crônica, fibromialgia, transtorno de ansiedade generalizada e crises parciais.",
    "efeitosAdversosPrincipais": [
      "Tontura e sonolência acentuadas",
      "Ganho de peso substancial",
      "Boca seca e constipação",
      "Edema periférico",
      "Visão turva / diplopia"
    ],
    "doseUsualReferencia": "VO: 150 mg a 600 mg ao dia, divididos em duas ou três tomadas.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar com ou sem alimentos, sempre nos mesmos horários.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir rígida orientação antiqueda. Sonolência e tonturas são muito comuns e limitam o início do tratamento.",
      "Monitorar a ocorrência de edema periférico de MMII e ganho de peso inexplicado.",
      "Orientar o paciente sobre os cuidados com a boca seca (ingestão de água).",
      "Exige desmame gradual ao interromper o tratamento (ao longo de pelo menos 1 semana)."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Lyrica (Pfizer) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Lyrica",
      "dose": "DailyMed/NIH - Pregabalin capsule",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 600,
      "observacao": "Dose máxima diária de 600mg. Ajustar dose em pacientes com insuficiência renal. Iniciar com doses menores e titular conforme tolerabilidade."
    }
  },
  {
    "id": "biperideno",
    "grupo": "Neurológicos e psiquiátricos",
    "nomeFarmaco": "Biperideno",
    "nomesComerciais": [
      "Akineton",
      "Cinetol",
      "Biperideno"
    ],
    "indicacaoResumo": "Anticolinérgico central indicado para controle de sintomas extrapiramidais induzidos por neurolépticos/antieméticos e tratamento da doença de Parkinson.",
    "efeitosAdversosPrincipais": [
      "Boca seca extrema",
      "Visão turva por midríase",
      "Delírio e alucinações (em altas doses)",
      "Constipação e retenção urinária",
      "Taquicardia"
    ],
    "doseUsualReferencia": "VO: 2 mg a 12 mg ao dia, fracionados. EV/IM (Distonia aguda): 2,5 mg a 5 mg injetados lentamente.",
    "viasAdministracao": [
      "VO",
      "EV",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar com água, preferencialmente junto às refeições (reduz irritação gástrica). EV Direto: Injetar a ampola (5 mg/mL) muito lentamente (mínimo 1-2 minutos) sob decúbito (risco de hipotensão súbita).",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9%. Não diluir em volumes elevados de infusão, via de regra administrado EV direto bem lento.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Droga antídoto de escolha para reações extrapiramidais graves (crise distônica por plasil ou haldol). Na administração EV direta, manter o paciente obrigatoriamente deitado durante a injeção e por 30 minutos após, devido ao risco elevado de hipotensão postural grave e tonturas.",
      "Monitorar rigorosamente retenção urinária, especialmente em homens idosos.",
      "Orientar o paciente sobre os efeitos anticolinérgicos marcados (boca seca, visão embaçada).",
      "Uso cauteloso em pacientes com glaucoma de ângulo estreito."
    ],
    "altoRisco": false,
    "controlado": true,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Akineton (Abbott) e Protocolos de Manejo Psiquiátrico de Emergência",
    "fontesClinicas": {
      "indicacao": "Bula Akineton",
      "dose": "DailyMed/NIH - Biperiden hydrochloride",
      "vias": "Bula profissional (Cuidados de hipotensão na via EV)",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 16,
      "observacao": "Dose máxima diária de 16mg. Em administração EV/IM, injetar lentamente para evitar hipotensão e efeitos colaterais cardiovasculares."
    }
  },
  {
    "id": "soro-fisiologico-0-9",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Soro fisiológico 0,9%",
    "nomesComerciais": [
      "Cloreto de Sódio 0,9%",
      "Soro Fisiológico"
    ],
    "indicacaoResumo": "Solução eletrolítica isotônica para expansão volêmica, diluição de medicamentos, hidratação e lavagem de mucosas.",
    "efeitosAdversosPrincipais": [
      "Sobrecarga hídrica (edema periférico/pulmonar)",
      "Acidose metabólica hiperclorêmica (em grandes volumes de infusão)",
      "Hipernatremia"
    ],
    "doseUsualReferencia": "EV: Velocidade de infusão e volume baseados estritamente na necessidade clínica e prescrição.",
    "viasAdministracao": [
      "EV",
      "SC",
      "Nasal",
      "Tópica"
    ],
    "preparoDiluicao": "Pronto para uso por via endovenosa ou inalatória. Hipodermóclise (SC): velocidade controlada.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "É o diluente universal compatível com a grande maioria dos medicamentos injetáveis (exceto anfotericina B e oxaliplatina).",
    "cuidadosRapidosEnfermagem": [
      "Monitorar sinais de sobrecarga circulatória (dispneia, estertores crepitantes pulmonares, ingurgitamento jugular), principalmente em idosos, cardiopatas e renais crônicos.",
      "Controlar a velocidade de infusão rigorosamente de acordo com o gotejamento prescrito.",
      "Controlar o balanço hídrico diário de pacientes em hidratação venosa contínua.",
      "Realizar a troca do equipo a cada 72-96 horas conforme protocolo de infecção institucional."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "gotejamento",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Terapia de Infusão INS (Infusion Nurses Society) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula de solução injetável de cloreto de sódio 0,9%",
      "dose": "Diretrizes de Reposição Volêmica e Balanço Hídrico",
      "vias": "Bula profissional",
      "diluicao": "Guia de compatibilidade de injetáveis"
    }
  },
  {
    "id": "soro-glicosado-5",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Soro glicosado 5%",
    "nomesComerciais": [
      "Glicose 5%",
      "Soro Glicosado 5%"
    ],
    "indicacaoResumo": "Solução isotônica na ampola (mas que age como hipotônica in vivo) indicada para reposição de água livre, diluição de medicamentos e veículo para aporte calórico.",
    "efeitosAdversosPrincipais": [
      "Hiperglicemia e glicosúria",
      "Hemólise (se infundido com sangue total)",
      "Hiponatremia por diluição (se infundidos grandes volumes rápidos)",
      "Irritação local e tromboflebite"
    ],
    "doseUsualReferencia": "EV: Volume e velocidade de infusão individualizados conforme prescrição médica e monitoramento glicêmico.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Pronto para uso. Empregado amplamente como veículo para infusão contínua de amiodarona, nitroglicerina, nitroprussiato e noradrenalina.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "NUNCA administrar na mesma linha ou misturar com sangue total ou hemocomponentes. A glicose provoca aglutinação e hemólise imediata das hemácias.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO: Nunca infundir na mesma linha de acesso venoso ou misturar soro glicosado com sangue/hemocomponentes (risco de hemólise celular e obstrução da linha).",
      "Monitorar a glicemia capilar do paciente, especialmente se diabético.",
      "Controlar velocidade de infusão para evitar hiperglicemia e diurese osmótica reflexa.",
      "Avaliar integridade do sítio venoso periférico (soluções glicosadas podem predispor a flebite)."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "gotejamento",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "INS Guidelines e Práticas Clínicas de Enfermagem em Terapia Intensiva",
    "fontesClinicas": {
      "indicacao": "Bula de solução injetável de glicose 5%",
      "dose": "Diretrizes de Terapia de Infusão",
      "vias": "Bula profissional (Proibição de infusão com sangue)"
    }
  },
  {
    "id": "ringer-lactato",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Ringer lactato",
    "nomesComerciais": [
      "Ringer Lactato",
      "Ringer com Lactato"
    ],
    "indicacaoResumo": "Solução eletrolítica balanceada para reidratação, reposição volêmica no choque hemorrágico, queimaduras e desidratação.",
    "efeitosAdversosPrincipais": [
      "Sobrecarga circulatória",
      "Alcalose metabólica (lactato é metabolizado em bicarbonato no fígado)",
      "Hipercalemia (em insuficientes renais)"
    ],
    "doseUsualReferencia": "EV: Conforme prescrição médica e avaliação hemodinâmica.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "Pronto para uso por via endovenosa.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Contém cálcio na sua formulação, sendo incompatível com diversos medicamentos e com o sangue citratado.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE INCOMPATIBILIDADE DE CÁLCIO: Devido à presença de cálcio na fórmula, NUNCA administrar Ringer Lactato na mesma linha de infusão de sangue total conservado em citrato (risco de coagulação na linha) ou de medicamentos incompatíveis com cálcio (como ceftriaxona - risco de precipitação fatal nos pulmões/rins de neonatos).",
      "Utilizar com cautela em hepatopatas graves (a conversão do lactato em bicarbonato pode estar prejudicada).",
      "Monitorar eletrólitos (potássio e sódio) e equilíbrio ácido-básico.",
      "Controlar velocidade de infusão e ausculta pulmonar contra sobrecarga volêmica."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "gotejamento",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Ringer com Lactato (B. Braun) e Alertas de Interações FDA",
    "fontesClinicas": {
      "indicacao": "Bula Ringer Lactato",
      "dose": "Diretrizes de Ressuscitação Volêmica (Surviving Sepsis Campaign)",
      "vias": "Bula profissional",
      "altoRisco": "Alerta de interação fatal do Cálcio com Ceftriaxona"
    }
  },
  {
    "id": "bicarbonato-de-sodio",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Bicarbonato de sódio",
    "nomesComerciais": [
      "Bicarbonato de Sódio 8,4%",
      "Bicarbonato de Sódio 3%"
    ],
    "indicacaoResumo": "Agente alcalinizante indicado para acidose metabólica grave, hiperkalemia severa, alcalinização urinária e parada cardiorrespiratória (em situações específicas).",
    "efeitosAdversosPrincipais": [
      "Necrose tecidual severa por extravasamento",
      "Alcalose metabólica severa",
      "Hipernatremia e hiperosmolaridade sérica",
      "Hipocalcemia (tetania)",
      "Hipokalemia por desvio intracelular"
    ],
    "doseUsualReferencia": "Acidose: calculada conforme gasometria arterial e déficit de bases. PCR (seletivo): 1 mEq/kg EV.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "EV Direto lento (emergência): Injetar a solução a 8,4% lentamente em acesso venoso central de preferência. Infusão: Diluir em SG 5% ou água para injeção (geralmente soluções isotônicas a 1,4% ou conforme prescrito).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Geralmente incompatível com SF 0,9% para diluições de grande volume devido ao alto teor de sódio resultante (hiperosmolaridade). Altamente incompatível em Y com sais de cálcio (precipita giz) e catecolaminas (desativa noradrenalina/dobutamina).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "ALERTA CRÍTICO DE EXTRAVASAMENTO: A solução de bicarbonato de sódio a 8,4% é extremamente hipertônica (aproximadamente 2000 mOsm/L). O extravasamento periférico causa irritação química severa, necrose tecidual e escaras. Monitorar rigorosamente a patência do acesso venoso. Preferir acesso venoso central se infusões contínuas.",
      "ALERTA CRÍTICO DE COMPATIBILIDADE: NUNCA infundir bicarbonato de sódio na mesma via/equipo de gluconato de cálcio ou cloreto de cálcio. Ocorre precipitação imediata de carbonato de cálcio (giz sólido), bloqueando o acesso e podendo causar embolia cristalina fatal.",
      "Monitorar pH sanguíneo (gasometria), potássio, sódio e cálcio ionizado.",
      "Lavar abundantemente a linha de infusão antes e depois de administrar se compartilhar acesso."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula profissional Bicarbonato de Sódio 8,4% (Equiplex), Guia ACLS e Alertas ISMP",
    "fontesClinicas": {
      "indicacao": "Bula do fabricante bicarbonato de sódio injetável",
      "dose": "ACLS Guidelines / Core Advanced Life Support",
      "vias": "Bula profissional (Alerta de extravasamento)",
      "diluicao": "ASHP Injectable Guide (Incompatibilidade física com Cálcio)",
      "altoRisco": "ISMP - Soluções eletrolíticas hipertônicas concentradas"
    },
    "faixaDoseSegura": {
      "minMgKg": 84,
      "maxMgKg": 84,
      "observacao": "Dose de 1 mEq/kg equivale a 84 mg/kg. Uso restrito a ambiente hospitalar. Monitorar gasometria e eletrólitos. Evitar extravasamento (risco de necrose)."
    }
  },
  {
    "id": "cloreto-de-sodio-hipertonico",
    "grupo": "Eletrólitos, soluções e reposição",
    "nomeFarmaco": "Cloreto de sódio hipertônico",
    "nomesComerciais": [
      "NaCl 10%",
      "NaCl 20%",
      "Soro Hipertônico 3%"
    ],
    "indicacaoResumo": "Reposição de sódio em hiponatremia sintomática grave e redução da pressão intracraniana em edema cerebral.",
    "efeitosAdversosPrincipais": [
      "Síndrome de desmielinização osmótica (se reposição rápida de sódio)",
      "Flebite e necrose por extravasamento",
      "Hipernatremia e hipercloremia",
      "Sobrecarga circulatória",
      "Acidose hiperclorêmica"
    ],
    "doseUsualReferencia": "Hiponatremia aguda grave: doses calculadas por protocolo de CTI. Redução de PIC: Soro hipertônico 3% de 100 a 250 mL EV rápido.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "DILUIÇÃO CRÍTICA. Ampolas de NaCl 10% ou 20% NUNCA devem ser injetadas sem diluição (bolus puro causa paralisia bulbar e óbito). Diluir no soro prescrito de forma homogênea. O soro hipertônico a 3% pode ser infundido pronto conforme protocolo.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Pode ser misturado com soro fisiológico ou água destilada para obter a concentração desejada (ex: 3%).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTA VIGILÂNCIA.",
      "ALERTA CRÍTICO DE SEGURANÇA (DESMIELINIZAÇÃO): A correção rápida da hiponatremia crônica com cloreto de sódio hipertônico pode causar a Síndrome de Desmielinização Osmótica (mielinólise pontina central), que gera lesão neurológica irreversível (paraplegia, disfagia, coma e morte). Seguir estritamente a taxa de infusão prescrita, limitando o aumento do sódio sérico a no máximo 8 a 10 mEq/L nas primeiras 24 horas.",
      "ALERTA DE IRRITAÇÃO: As soluções concentradas (NaCl 10%, 20% ou soro 3%) são altamente irritantes para as veias. Administrar preferencialmente por acesso venoso central. Se periférico, escolher veia calibrosa, monitorar sinais de flebite e extravasamento.",
      "Realizar dupla checagem na preparação e infusão."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Diretrizes de Terapia Intensiva para Hiponatremia e Alertas de Eletrólitos Concentrados ISMP",
    "fontesClinicas": {
      "indicacao": "Bula profissional NaCl 10% e 20%",
      "dose": "Consensos Europeu e Americano de Diagnóstico e Tratamento da Hiponatremia",
      "vias": "Bula profissional",
      "diluicao": "Instruções de cálculo para preparo de NaCl 3%",
      "altoRisco": "ISMP - Alerta máximo para Eletrólitos Concentrados em Ampola"
    }
  },
  {
    "id": "sulfato-ferroso",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Sulfato ferroso",
    "nomesComerciais": [
      "Sulferrol",
      "Noripurum (outro sal)",
      "Anemiason",
      "Sulfato Ferroso"
    ],
    "indicacaoResumo": "Tratamento e prevenção de anemia ferropriva (deficiência de ferro).",
    "efeitosAdversosPrincipais": [
      "Fezes escuras/pretas (comum e inofensivo)",
      "Epigastralgia e náuseas",
      "Obstipação intestinal ou diarreia",
      "Escurecimento temporário dos dentes (solução oral)"
    ],
    "doseUsualReferencia": "VO: 60 mg a 200 mg de ferro elementar ao dia, fracionados.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Tomar preferencialmente com o estômago vazio (1 hora antes ou 2 horas após as refeições) associado a uma fonte de vitamina C (ex: suco de laranja).",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA AO PACIENTE: Orientar o paciente de que o sulfato ferroso deixará as fezes com coloração preta/escura. Explicar que isso é um efeito esperado e inofensivo decorrente da excreção do ferro não absorvido, prevenindo alarmes desnecessários de hemorragia digestiva.",
      "A absorção do ferro é máxima com o estômago vazio. Se o paciente apresentar intolerância gástrica importante (azia/náuseas), pode ser administrado junto ou logo após as refeições, ciente de que a absorção será menor.",
      "Orientar a não tomar o sulfato ferroso com café, chás ou laticínios (cálcio e polifenóis reduzem drasticamente a absorção de ferro).",
      "Gotas pediátricas: orientar os pais a administrar com canudo ou higienizar a boca da criança após a dose para evitar o escurecimento dos dentes."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Sulferrol (EMS) e diretrizes de anemia do Ministério da Saúde",
    "fontesClinicas": {
      "indicacao": "Bula Sulferrol",
      "dose": "Diretrizes OMS de suplementação de ferro",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "minMgKg": 3,
      "maxMgKg": 6,
      "maxDiariaMg": 200,
      "observacao": "Dose baseada em ferro elementar. Em pediatria, a dose usual é de 3 a 6 mg/kg/dia. Não exceder 200 mg de ferro elementar ao dia."
    }
  },
  {
    "id": "acido-folico",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Ácido fólico",
    "nomesComerciais": [
      "Endofolin",
      "Folacin",
      "Ácido Fólico"
    ],
    "indicacaoResumo": "Tratamento de anemia megaloblástica por deficiência de folato e prevenção de defeitos do tubo neural fetal durante a gestação.",
    "efeitosAdversosPrincipais": [
      "Náuseas",
      "Flatulência",
      "Irritabilidade e insônia (em doses muito altas)",
      "Reações alérgicas cutâneas (raras)"
    ],
    "doseUsualReferencia": "VO: Anemia: 1 mg a 5 mg ao dia. Prevenção na gestação: 0,4 mg (400 mcg) a 5 mg ao dia.",
    "viasAdministracao": [
      "VO"
    ],
    "preparoDiluicao": "Uso oral. Ingerir o comprimido com água.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Não se aplica.",
    "cuidadosRapidosEnfermagem": [
      "Garantir administração em gestantes ou mulheres planejando engravidar conforme protocolo de saúde pública para prevenção de espinha bífida e anencefalia.",
      "Monitorar a resposta hematológica (melhora do hemograma em anemias).",
      "Doses elevadas de ácido fólico podem mascarar os sintomas hematológicos da deficiência de vitamina B12, enquanto a degeneração neurológica desta última continua progredindo. Investigar deficiência conjunta.",
      "Pode ser tomado independente de alimentos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Endofolin (Biolab) e Recomendações Febrasgo",
    "fontesClinicas": {
      "indicacao": "Bula Endofolin",
      "dose": "Diretrizes Febrasgo / CDC - Suplementação de folato na gestação",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 5,
      "observacao": "Dose máxima diária de 5mg. Em gestantes com histórico de defeitos do tubo neural, a dose pode ser maior sob estrita orientação médica."
    }
  },
  {
    "id": "vitamina-b12",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Vitamina B12",
    "nomesComerciais": [
      "Cronobê",
      "Citoneurin (associado)",
      "Rubranovo",
      "Vitamina B12"
    ],
    "indicacaoResumo": "Tratamento de anemia perniciosa, deficiência de vitamina B12 e distúrbios neurológicos associados.",
    "efeitosAdversosPrincipais": [
      "Reações alérgicas no local da injeção",
      "Diarreia leve",
      "Prurido cutâneo",
      "Cefaleia"
    ],
    "doseUsualReferencia": "IM/VO: Deficiência severa/anemia: 1.000 mcg IM uma vez por semana por 4 semanas, seguida de manutenção de 1.000 mcg IM mensal.",
    "viasAdministracao": [
      "VO",
      "IM"
    ],
    "preparoDiluicao": "VO: Tomar o comprimido. IM: Uso de solução injetável (geralmente cianocobalamina ou hidroxocobalamina). Injetar estritamente por via IM profunda.",
    "podeDiluirEmSF09": false,
    "observacaoSobreSoro": "Formulações IM de vitamina B12 de liberação lenta não devem ser administradas EV.",
    "cuidadosRapidosEnfermagem": [
      "Garantir aplicação IM profunda em glúteo ou vasto lateral para minimizar desconforto e reações locais.",
      "Monitorar ativamente os níveis de potássio nas primeiras 48 horas da correção da anemia megaloblástica grave (a replicação celular rápida pode consumir potássio, gerando hipokalemia severa).",
      "Avaliar melhora de sintomas neurológicos (parestesia, formigamentos nas extremidades) decorrentes da deficiência.",
      "Registrar a administração nos esquemas de controle mensal de anemia perniciosa."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Cronobê (Biolab) e Rename",
    "fontesClinicas": {
      "indicacao": "Bula Cronobê",
      "dose": "DailyMed/NIH - Cyanocobalamin injection",
      "vias": "Bula profissional",
      "diluicao": "Não se aplica"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 1,
      "observacao": "Dose de 1.000 mcg (1 mg) é o padrão para reposição. Em pediatria, a dose varia conforme a causa da deficiência. Monitorar níveis séricos."
    }
  },
  {
    "id": "vitamina-k",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Vitamina K",
    "nomesComerciais": [
      "Kanakion MM",
      "Kavit",
      "Vitamina K1"
    ],
    "indicacaoResumo": "Fitomenadiona indicada para hemorragia por superdosagem de anticoagulante oral (varfarina), deficiência de vitamina K e profilaxia de doença hemorrágica do recém-nascido.",
    "efeitosAdversosPrincipais": [
      "Reação anafilactoide grave (na infusão EV rápida)",
      "Dor e eritema no local da injeção",
      "Rubor facial e sudorese",
      "Sabor metálico na boca"
    ],
    "doseUsualReferencia": "Adultos: 1 mg a 10 mg. Recém-nascidos: 0,5 mg a 1 mg IM logo após o nascimento. EV: Inundar de forma lenta conforme protocolo.",
    "viasAdministracao": [
      "VO",
      "IM",
      "EV",
      "SC"
    ],
    "preparoDiluicao": "VO: Apresentação em gotas ou conteúdo de ampolas orais. SC/IM: Injeção direta. EV: DILUIÇÃO OBRIGATÓRIA E INFUSÃO LENTA. Diluir a ampola de fitomenadiona em 50 mL de SG 5% ou SF 0,9% e infundir em bomba de infusão em no mínimo 20 a 30 minutos. Proteger a solução da luz.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Incompatível com outros injetáveis. A solução diluída deve ser infundida imediatamente e protegida da luz (droga fotossensível).",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO DE VIA ENDOVENOSA: A infusão endovenosa rápida de vitamina K pode causar reações anafilactoides severas com broncoespasmo, cianose, hipotensão profunda, parada cardiorrespiratória e morte súbita (choque por Kanakion). NUNCA administrar em bolus direto. Diluir a dose em 50 mL de soro e correr muito lentamente (20-30 minutos). A via subcutânea é mais segura e frequentemente preferida.",
      "Neonatologia: Garantir aplicação IM da dose profilática de 1 mg de fitomenadiona nas primeiras horas de vida do recém-nascido para evitar sangramentos.",
      "Droga fotossensível: proteger a ampola e a solução diluída da exposição solar/luminosa direta.",
      "Monitorar tempo de protrombina / RNI para avaliar reversão da anticoagulação."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Kanakion MM (Cheplapharm) e Alertas de Reação Anafilactoide FDA",
    "fontesClinicas": {
      "indicacao": "Bula Kanakion",
      "dose": "DailyMed/NIH - Phytonadione injection",
      "vias": "Bula profissional (Alerta de reações de hipersensibilidade grave EV)",
      "diluicao": "ASHP Injectable Guide (Proteção da luz e taxas de infusão)"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.1,
      "maxMgKg": 1,
      "maxDiariaMg": 50,
      "observacao": "Em recém-nascidos, dose única de 0,5-1mg IM. Em adultos, até 10mg/dose. EV deve ser lenta (risco de anafilaxia). Monitorar TP/INR."
    }
  },
  {
    "id": "tiamina",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Tiamina",
    "nomesComerciais": [
      "Beneum",
      "Vitamina B1",
      "Tiamina"
    ],
    "indicacaoResumo": "Vitamina B1 indicada para tratamento de beribéri, neurite alcoólica e prevenção/tratamento da Encefalopatia de Wernicke-Korsakoff.",
    "efeitosAdversosPrincipais": [
      "Reações anafilactoides (raras, em infusão EV rápida)",
      "Sensação de calor",
      "Prurido cutâneo",
      "Náuseas"
    ],
    "doseUsualReferencia": "VO: 100 mg a 300 mg ao dia. EV/IM (Wernicke): 100 mg a 500 mg a cada 8 horas.",
    "viasAdministracao": [
      "VO",
      "IM",
      "EV"
    ],
    "preparoDiluicao": "VO: Tomar com água. EV Direto: Recomenda-se diluir a ampola (geralmente 100 mg/mL) em 50 a 100 mL de SF 0,9% ou SG 5% e infundir em 15 a 30 minutos.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA CRÍTICO EM PACIENTES ALCOÓLICOS/DESNUTRIDOS: A tiamina deve ser infundida ANTES da administração de qualquer infusão de soro glicosado ou carboidratos. A sobrecarga rápida de glicose consome as últimas reservas de tiamina do organismo, precipitando ou agravando de forma irreversível a Encefalopatia de Wernicke.",
      "Monitorar a ocorrência de reações de hipersensibilidade (prurido, hipotensão) na administração EV.",
      "IM: Injetar profundamente em músculo grande. Pode causar dor local transitória.",
      "Avaliar melhora no estado cognitivo e motor."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "validacaoDoseSegura",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Beneum (Biolab) e Diretrizes de Manejo de Abstinência Alcoólica e Encefalopatia",
    "fontesClinicas": {
      "indicacao": "Bula Beneum",
      "dose": "Guidelines Wernicke encephalopathy - Royal College of Physicians",
      "vias": "Bula profissional",
      "diluicao": "Manual de Injetáveis (Ordem de administração Glicose vs Tiamina)"
    },
    "faixaDoseSegura": {
      "maxDiariaMg": 1500,
      "observacao": "Dose máxima diária de 1500mg para Wernicke. Em administração EV, infundir lentamente para evitar reações anafilactoides ou hipotensão."
    }
  },
  {
    "id": "polivitaminico",
    "grupo": "Vitaminas e minerais",
    "nomeFarmaco": "Polivitamínico",
    "nomesComerciais": [
      "Frutovance",
      "Cerne B",
      "M.V.I. Adult",
      "Polivitamínico EV"
    ],
    "indicacaoResumo": "Suplementação vitamínica diária em pacientes sob nutrição parenteral ou hidratação venosa prolongada.",
    "efeitosAdversosPrincipais": [
      "Reações alérgicas ou anafiláticas (raras)",
      "Náuseas e tontura",
      "Sensação de calor facial",
      "Dor e flebite no local da infusão"
    ],
    "doseUsualReferencia": "EV: 1 ampola ou frasco adicionado diretamente à solução de infusão diária.",
    "viasAdministracao": [
      "EV"
    ],
    "preparoDiluicao": "EV Infusão: NUNCA administrar sem diluir. Adicionar o conteúdo do frasco/ampola em pelo menos 500 mL a 1.000 mL de SF 0,9% ou SG 5%. Infundir de forma lenta contínua.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível com SF 0,9% e SG 5%. Uma vez adicionado ao soro, a solução deve ser protegida da luz direta (as vitaminas degradam-se rapidamente com a luz) e usada em até 24 horas.",
    "cuidadosRapidosEnfermagem": [
      "ALERTA DE FOTOSSENSIBILIDADE: As vitaminas contidas na solução (especialmente riboflavina e A) são altamente sensíveis à luz. Proteger o frasco de soro de infusão utilizando capa protetora fotossensível opaca para garantir a estabilidade das vitaminas.",
      "NUNCA administrar por via endovenosa direta (bolus sem diluição). O volume concentrado é hiperosmolar e causa flebite severa imediata.",
      "Controlar gotejamento de forma constante.",
      "Avaliar histórico de alergia a complexos vitamínicos."
    ],
    "altoRisco": false,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": false,
    "tipoCalculadoraDose": null,
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Bula Cerne B (Baxter) / Frutovance (Laboratório JP) e Recomendações de Nutrição Parenteral",
    "fontesClinicas": {
      "indicacao": "Bula Cerne B / Frutovance",
      "dose": "Guidelines ASPEN / ESPEN de nutrição parenteral",
      "vias": "Bula profissional",
      "diluicao": "ASHP Injectable Guide (Proteção fotossensível e riscos de bolus)"
    }
  },
  {
    "id": "cloreto-de-potassio",
    "grupo": "Cardiologia e Hemodinâmica",
    "nomeFarmaco": "Cloreto de potássio",
    "nomesComerciais": [
      "KCL (Ampolas)"
    ],
    "indicacaoResumo": "Eletrólito com papel fundamental no sistema cardiovascular.",
    "efeitosAdversosPrincipais": [
      "Hipercalemia com arritmias graves ou parada cardíaca",
      "Dor, flebite e esclerose no local da injeção EV",
      "Desconforto gástrico (uso VO)"
    ],
    "doseUsualReferencia": "Titular de acordo com exames laboratoriais e protocolo institucional.",
    "viasAdministracao": [
      "EV",
      "VO"
    ],
    "preparoDiluicao": "A injeção EV DEVE SER DILUÍDA ANTES DA ADMINISTRAÇÃO (em SF 0,9% ou outra solução compatível) e infundida lentamente. NUNCA fazer em bolus direto.",
    "podeDiluirEmSF09": true,
    "observacaoSobreSoro": "Compatível e deve ser diluído em SF 0,9% (ou solução prescrita).",
    "cuidadosRapidosEnfermagem": [
      "MEDICAMENTO DE ALTO RISCO (ISMP). O KCL concentrado em bolus causa PARADA CARDÍACA FATAL.",
      "Guarde em local separado de outras ampolas idênticas.",
      "Taxa máxima de infusão EV geralmente é de 10 a 20 mEq/hora com monitorização de ECG."
    ],
    "altoRisco": true,
    "controlado": false,
    "antimicrobiano": false,
    "possuiCalculadoraDose": true,
    "tipoCalculadoraDose": "diluicao",
    "statusRevisao": "revisado",
    "nivelConfianca": "alto",
    "revisadoPor": "Antigravity - Enfermagem",
    "dataRevisao": "2026-05-21",
    "fonte": "Protocolos ISMP e Diretrizes de Controle",
    "fontesClinicas": {
      "indicacao": "Bula profissional e Protocolo KCL",
      "dose": "DailyMed/NIH",
      "vias": "DailyMed/NIH",
      "diluicao": "Bula profissional e protocolo",
      "compatibilidadeSF09": "Consultar fabricante",
      "efeitosAdversos": "DailyMed/NIH",
      "altoRisco": "Listado como alto risco ISMP"
    },
    "faixaDoseSegura": {
      "minMgKg": 0.5,
      "maxMgKg": 2,
      "maxDiariaMg": 6000,
      "observacao": "A dose deve ser titulada conforme potassemia. Em EV, nunca administrar em bolus; risco de parada cardíaca. Infusão periférica máxima de 40 mEq/L."
    }
  }
];

export const reviewedMedicationsSeed = reviewedMedications;
