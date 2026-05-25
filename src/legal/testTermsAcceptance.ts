import * as SecureStore from 'expo-secure-store';

import { TERMO_TESTE_VERSION } from './termoTeste';

export const TEST_TERMS_ACCEPTANCE_KEY = 'clivo_test_terms_accepted';

export type TestTermsAcceptance = {
  accepted: true;
  acceptedAt: string;
  version: string;
};

export async function getTestTermsAcceptance(): Promise<TestTermsAcceptance | null> {
  try {
    const rawAcceptance = await SecureStore.getItemAsync(TEST_TERMS_ACCEPTANCE_KEY);

    if (!rawAcceptance) {
      return null;
    }

    const parsedAcceptance = JSON.parse(rawAcceptance) as Partial<TestTermsAcceptance>;

    if (
      parsedAcceptance.accepted === true &&
      typeof parsedAcceptance.acceptedAt === 'string' &&
      parsedAcceptance.version === TERMO_TESTE_VERSION
    ) {
      return parsedAcceptance as TestTermsAcceptance;
    }
  } catch {
    return null;
  }

  return null;
}

export async function saveTestTermsAcceptance() {
  const acceptance: TestTermsAcceptance = {
    accepted: true,
    acceptedAt: new Date().toISOString(),
    version: TERMO_TESTE_VERSION
  };

  await SecureStore.setItemAsync(
    TEST_TERMS_ACCEPTANCE_KEY,
    JSON.stringify(acceptance)
  );

  return acceptance;
}
