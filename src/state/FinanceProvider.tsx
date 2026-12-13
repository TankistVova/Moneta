import * as LocalAuthentication from 'expo-local-authentication';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Alert, AppState, Platform } from 'react-native';
import type { TransactionInput, VaultData } from '../domain/types';
import * as vault from '../services/vault';
import { VaultSession } from './VaultSession';

type LockState = 'locked' | 'unlocking' | 'unlocked';
interface FinanceContextValue {
  data: VaultData | null;
  lockState: LockState;
  authError: string | null;
  authReady: boolean;
  biometricAvailable: boolean;
  isWebDemo: boolean;
  unlock(): Promise<void>;
  lock(): void;
  saveTransaction(input: TransactionInput): Promise<void>;
  deleteTransaction(id: string): void;
  updateBudget(category: string, limit: number): void;
}
const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<VaultData | null>(null);
  const [lockState, setLockState] = useState<LockState>('locked');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(Platform.OS === 'web');
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [session] = useState(() => new VaultSession(vault, setData));
  const authenticating = useRef(false);
  const backgroundAt = useRef<number | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;
    Promise.all([LocalAuthentication.hasHardwareAsync(), LocalAuthentication.isEnrolledAsync()])
      .then(([hardware, enrolled]) => { if (active) setBiometricAvailable(hardware && enrolled); })
      .catch(() => { if (active) setBiometricAvailable(false); })
      .finally(() => { if (active) setAuthReady(true); });
    return () => { active = false; };
  }, []);

  const lock = useCallback(() => {
    if (authenticating.current) return;
    session.lock();
    setAuthError(null);
    setLockState('locked');
  }, [session]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (authenticating.current) return;
      if (state === 'background') backgroundAt.current = Date.now();
      if (state === 'active' && backgroundAt.current !== null) {
        const elapsed = Date.now() - backgroundAt.current;
        backgroundAt.current = null;
        if (elapsed >= 30_000) lock();
      }
    });
    return () => subscription.remove();
  }, [lock]);

  const unlock = useCallback(async () => {
    if (!authReady || authenticating.current) return;
    authenticating.current = true;
    setLockState('unlocking');
    setAuthError(null);
    try {
      if (Platform.OS !== 'web') {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Вход в «Монету»', cancelLabel: 'Отмена',
          fallbackLabel: 'Код устройства', disableDeviceFallback: false,
        });
        if (!result.success) {
          setAuthError('Вход не выполнен. Повторите аутентификацию.');
          setLockState('locked');
          return;
        }
      }
      await session.open();
      backgroundAt.current = null;
      setLockState('unlocked');
    } catch {
      session.lock();
      setAuthError('Не удалось открыть хранилище. Сохранённые данные не изменены. Повторите вход; не удаляйте приложение.');
      setLockState('locked');
    } finally { authenticating.current = false; }
  }, [authReady, session]);

  const saveTransaction = useCallback(async (input: TransactionInput) => {
    await session.mutate(current => {
      const transaction = { ...input, id: input.id ?? `${Date.now()}-${Math.random().toString(16).slice(2)}` };
      const exists = current.transactions.some(t => t.id === transaction.id);
      return { ...current, transactions: exists
        ? current.transactions.map(t => t.id === transaction.id ? transaction : t)
        : [transaction, ...current.transactions] };
    });
  }, [session]);

  const deleteTransaction = useCallback((id: string) => {
    session.mutate(current => ({ ...current, transactions: current.transactions.filter(t => t.id !== id) }))
      .catch(() => Alert.alert('Операция не удалена', 'Не удалось записать данные. Повторите попытку.'));
  }, [session]);

  const updateBudget = useCallback((category: string, limit: number) => {
    session.mutate(current => ({ ...current, budgets: current.budgets.some(b => b.category === category)
      ? current.budgets.map(b => b.category === category ? { category, limit } : b)
      : [...current.budgets, { category, limit }] }))
      .catch(() => Alert.alert('Лимит не сохранён', 'Не удалось записать данные. Повторите попытку.'));
  }, [session]);

  const value = useMemo(() => ({ data, lockState, authError, authReady, biometricAvailable,
    isWebDemo: Platform.OS === 'web', unlock, lock, saveTransaction, deleteTransaction, updateBudget }),
  [data, lockState, authError, authReady, biometricAvailable, unlock, lock, saveTransaction, deleteTransaction, updateBudget]);
  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used inside FinanceProvider');
  return context;
}
