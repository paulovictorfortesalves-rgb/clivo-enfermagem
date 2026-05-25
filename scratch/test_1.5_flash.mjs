const apiKey = 'AIzaSyC2mdTn35K3R0tvzffvXs7lOH9iUP5Zevg';
const model = 'gemini-flash-latest';

const medication = {
  nomeFarmaco: 'Dipirona',
  grupo: 'Analgésicos e antitérmicos',
  indicacaoResumo: 'Analgésico e antitérmico, usado para dor e febre.',
  doseUsualReferencia: 'Adultos: 500 mg a 1 g por dose, conforme prescrição, podendo repetir em intervalos usuais de 6/6 h ou 8/8 h. Dose máxima usual: 4 g/dia. Pediatria: usar cálculo por peso conforme bula/protocolo.',
  viasAdministracao: ['VO', 'EV', 'IM']
};

const prompt = `Você é um farmacêutico clínico e educador de enfermagem especializado em dosagens pediátricas e adultas seguras.
Sua tarefa é analisar as informações do medicamento abaixo e definir os parâmetros de segurança de dosagem para a calculadora do aplicativo.

Medicamento:
Nome do Fármaco: ${medication.nomeFarmaco}
Grupo: ${medication.grupo}
Indicação Resumo: ${medication.indicacaoResumo}
Dose Usual Referência: ${medication.doseUsualReferencia}
Vias de Administração: ${JSON.stringify(medication.viasAdministracao)}

Você deve decidir se este medicamento é elegível para uma calculadora de validação de dose segura no app. 
Elegibilidade: Medicamentos sistêmicos (orais, injetáveis, inalatórios) com faixas terapêuticas definidas, principalmente por peso (mg/kg) para pediatria/adultos ou com limite diário absoluto em mg. Medicamentos tópicos locais (cremes, pomadas, colírios, sprays nasais locais, etc.) geralmente NÃO são elegíveis (elegivel = false).

Retorne um objeto JSON contendo exatamente as seguintes propriedades:
- elegivel (boolean): Se o medicamento é elegível para validação de dose.
- minMgKg (number, opcional): A dose mínima recomendada por kg de peso do paciente para uma única dose (em mg/kg). Se a referência clinical usual for por mg/kg (muito comum em pediatria), extraia ou estime a partir da dose usual. Não preencha se não houver referência de dosagem por peso.
- maxMgKg (number, opcional): A dose máxima recomendada por kg de peso do paciente para uma única dose (em mg/kg). Não preencha se não houver referência de dosagem por peso.
- maxDiariaMg (number, opcional): A dose máxima recomendada diária absoluta em mg (ex: 4000 para Dipirona/Paracetamol, 2000 para Vancomicina, etc.).
- observacao (string): Uma observação ou recomendação clínica em português do Brasil relacionada à segurança de dose (por exemplo, "Dose máxima diária de 4g. Evitar infusão rápida para evitar hipotensão.", máximo de 150 caracteres).

IMPORTANTE: Baseie as informações em referências clínicas reais e atualizadas de no máximo 5 anos de atualização. Seja preciso nos números.
Retorne APENAS o JSON válido, sem tags markdown ou comentários.`;

console.log('Sending request to Gemini Flash Latest...');
fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
  body: JSON.stringify({
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      temperature: 0.1
    }
  })
})
.then(r => r.json().then(j => {
  console.log('Success! Result:');
  console.log(j.candidates?.[0]?.content?.parts?.[0]?.text || j);
}))
.catch(console.error);
