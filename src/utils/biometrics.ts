import { Platform } from 'react-native';

declare const require: (path: string) => any;

type BiometryType = 'TouchID' | 'FaceID' | 'Biometrics';

type SensorResult = {
  available: boolean;
  biometryType?: BiometryType;
  error?: string;
};

type PromptOptions = {
  promptMessage: string;
  cancelButtonText?: string;
  fallbackPromptMessage?: string;
};

type PromptResult = {
  success: boolean;
  error?: string;
};

let biometricsInstance: any | null = null;

const getBiometrics = () => {
  if (Platform.OS === 'web') {
    return null;
  }

  try {
    const Module = require('react-native-biometrics').default;
    if (!Module) {
      return null;
    }
    if (!biometricsInstance) {
      biometricsInstance = new Module();
    }
    return biometricsInstance;
  } catch (error) {
    return null;
  }
};

export const checkSensorAvailability = async (): Promise<SensorResult> => {
  const biometrics = getBiometrics();
  if (!biometrics) {
    return { available: false, error: 'UNAVAILABLE' };
  }
  try {
    return await biometrics.isSensorAvailable();
  } catch (error) {
    return { available: false, error: 'UNAVAILABLE' };
  }
};

export const createBiometricKeys = async () => {
  const biometrics = getBiometrics();
  if (!biometrics) {
    return { success: false, error: 'UNAVAILABLE' };
  }

  try {
    const result = await biometrics.createKeys();
    return { success: Boolean(result?.publicKey) };
  } catch (error) {
    return { success: false, error: 'UNAVAILABLE' };
  }
};

export const promptBiometrics = async (options: PromptOptions): Promise<PromptResult> => {
  const biometrics = getBiometrics();
  if (!biometrics) {
    return { success: false, error: 'UNAVAILABLE' };
  }

  try {
    return await biometrics.simplePrompt(options);
  } catch (error) {
    return { success: false, error: 'UNAVAILABLE' };
  }
};
