import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const apiKey = 'AIzaSyC2mdTn35K3R0tvzffvXs7lOH9iUP5Zevg';
const models = [
  'gemini-flash-latest',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-3.5-flash',
  'gemini-3.1-flash-lite'
];
let currentModelIndex = 0;
const seedPath = 'c:/Users/Paulo Victor/OneDrive/Desktop/App Enfermagem Repaginado/src/data/medications.reviewed.seed.ts';
const cachePath = path.join(process.cwd(), 'scratch', 'safe_doses_cache.json');
const tempSeedPath = path.join(process.cwd(), 'scratch', 'temp_reviewed_seed.mjs');

// Helper to sleep
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Load cache
let cache = {};
if (fs.existsSync(cachePath)) {
  try {
    cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    console.log(`Loaded ${Object.keys(cache).length} cached items.`);
  } catch (err) {
    console.error('Failed to parse cache:', err);
  }
}

const saveCache = () => {
  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2), 'utf8');
};

function parseJsonFromMarkdown(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  return JSON.parse(cleaned.trim());
}

async function callGemini(medication, retries = 10) {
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
Retorne APENAS o JSON válido. Não inclua texto explicativo fora do JSON.`;

  for (let attempt = 1; attempt <= retries; attempt++) {
    const activeModel = models[currentModelIndex];
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent`, {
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
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: ${await response.text()}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        throw new Error('Empty response from Gemini');
      }

      return parseJsonFromMarkdown(text);
    } catch (err) {
      console.warn(`Attempt ${attempt} failed for ${medication.nomeFarmaco} using ${activeModel}:`, err.message);
      if (err.message.includes('429')) {
        currentModelIndex = (currentModelIndex + 1) % models.length;
        const nextModel = models[currentModelIndex];
        console.log(`Rate limited! Rotating to next model: ${nextModel}...`);
        if (attempt < retries) {
          await sleep(1000);
          continue;
        }
      }
      if (attempt === retries) throw err;
      const delay = 4000 * attempt;
      await sleep(delay);
    }
  }
}

async function run() {
  try {
    // 1. Prepare temp seed file for loading
    console.log('Preparing seed file...');
    let seedContent = fs.readFileSync(seedPath, 'utf8');
    seedContent = seedContent.replace("import type { Medication } from '../types/medication';", "//");
    seedContent = seedContent.replace("export const reviewedMedications: Medication[] =", "export const reviewedMedications =");
    fs.writeFileSync(tempSeedPath, seedContent, 'utf8');

    // 2. Import reviewedMedications
    const fileUrl = pathToFileURL(tempSeedPath).href;
    const { reviewedMedications } = await import(fileUrl);
    console.log(`Loaded ${reviewedMedications.length} medications from seed.`);

    // 3. Process each medication
    let updatedCount = 0;
    for (let i = 0; i < reviewedMedications.length; i++) {
      const med = reviewedMedications[i];
      
      // Skip if it already has faixaDoseSegura (like Vancomicina)
      if (med.faixaDoseSegura && Object.keys(med.faixaDoseSegura).length > 0) {
        console.log(`[${i+1}/${reviewedMedications.length}] Skipping ${med.nomeFarmaco} (already has safety range in TS file)`);
        continue;
      }

      // Check cache first
      if (cache[med.id]) {
        const result = cache[med.id];
        if (result.elegivel) {
          med.faixaDoseSegura = {
            minMgKg: result.minMgKg,
            maxMgKg: result.maxMgKg,
            maxDiariaMg: result.maxDiariaMg,
            observacao: result.observacao
          };
          // Only change tipoCalculadoraDose if it is dosePorPeso or null
          if (med.tipoCalculadoraDose === 'dosePorPeso' || med.tipoCalculadoraDose === null) {
            med.tipoCalculadoraDose = 'validacaoDoseSegura';
            med.possuiCalculadoraDose = true;
          }
          updatedCount++;
        }
        continue;
      }

      console.log(`[${i+1}/${reviewedMedications.length}] Querying Gemini for ${med.nomeFarmaco}...`);
      try {
        const result = await callGemini(med);
        cache[med.id] = result;
        saveCache();

        if (result.elegivel) {
          med.faixaDoseSegura = {
            minMgKg: result.minMgKg,
            maxMgKg: result.maxMgKg,
            maxDiariaMg: result.maxDiariaMg,
            observacao: result.observacao
          };
          if (med.tipoCalculadoraDose === 'dosePorPeso' || med.tipoCalculadoraDose === null) {
            med.tipoCalculadoraDose = 'validacaoDoseSegura';
            med.possuiCalculadoraDose = true;
          }
          updatedCount++;
          console.log(`  -> Added safety range: min=${result.minMgKg}, max=${result.maxMgKg}, dailyMax=${result.maxDiariaMg}`);
        } else {
          console.log(`  -> Ineligible for safe dose validation.`);
        }
      } catch (err) {
        console.error(`Failed to process ${med.nomeFarmaco}:`, err);
        // Save cache and stop so user can see what happened or retry
        saveCache();
        throw err;
      }

      // Sleep to prevent rate limit
      await sleep(2000);
    }

    console.log(`Finished processing all medications. Updated: ${updatedCount}`);

    // 4. Write back to TypeScript seed file
    console.log('Writing updated seed file back...');
    const outputContent = `import type { Medication } from '../types/medication';

export const reviewedMedications: Medication[] = ${JSON.stringify(reviewedMedications, null, 2)};

export const reviewedMedicationsSeed = reviewedMedications;
`;
    fs.writeFileSync(seedPath, outputContent, 'utf8');
    console.log('Seed file successfully updated!');

  } catch (err) {
    console.error('Execution failed:', err);
  } finally {
    // Clean up temp seed
    if (fs.existsSync(tempSeedPath)) {
      fs.unlinkSync(tempSeedPath);
    }
  }
}

run();
