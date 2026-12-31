import { beforeEach, describe, expect, it } from 'vitest';
import {
  getPasswordStrength,
  hashPassword,
  loginUser,
  requestPasswordResetCode,
  resetUserPassword,
  signUpUser,
  validateEmail,
  validateName,
  validatePassword,
} from './authStore';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

describe('Movira Auth Store & Validation', () => {
  beforeEach(() => {
    (globalThis as unknown as { window: { localStorage: ReturnType<typeof createMemoryStorage> } }).window = {
      localStorage: createMemoryStorage(),
    };
  });

  it('validates email, name, and strong password rules', () => {
    expect(validateEmail('bad-email')).not.toBeNull();
    expect(validateEmail('dancer@movira.app')).toBeNull();

    expect(validateName('A')).not.toBeNull();
    expect(validateName('Aarav')).toBeNull();

    expect(validatePassword('short')).not.toBeNull();
    expect(validatePassword('alllowercase1')).not.toBeNull();
    expect(validatePassword('NoNumbersHere')).not.toBeNull();
    expect(validatePassword('MoviraDance1')).toBeNull();

    expect(getPasswordStrength('MoviraDance1!').label).toBe('Strong');
  });

  it('hashes passwords with salt and supports signup, login, and password reset', async () => {
    const hash = await hashPassword('MoviraDance1', 'randomsalt');
    expect(hash).not.toBe('MoviraDance1');
    expect(hash.length).toBeGreaterThanOrEqual(8);

    const signupRes = await signUpUser('Aarav', 'aarav@movira.app', 'MoviraDance1');
    expect(signupRes.ok).toBe(true);

    const dupRes = await signUpUser('Aarav', 'aarav@movira.app', 'MoviraDance1');
    expect(dupRes.ok).toBe(false);

    const badLogin = await loginUser('aarav@movira.app', 'WrongPass1');
    expect(badLogin.ok).toBe(false);

    const goodLogin = await loginUser('aarav@movira.app', 'MoviraDance1');
    expect(goodLogin.ok).toBe(true);

    const resetReq = requestPasswordResetCode('aarav@movira.app');
    expect(resetReq.ok).toBe(true);

    const resetRes = await resetUserPassword('aarav@movira.app', 'NewMovira2');
    expect(resetRes.ok).toBe(true);

    const newLogin = await loginUser('aarav@movira.app', 'NewMovira2');
    expect(newLogin.ok).toBe(true);
  });
});
