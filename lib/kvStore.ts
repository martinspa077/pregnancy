import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

type KV = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const memory = new Map<string, string>();
const memoryKV: KV = {
  getItem: async (k) => memory.get(k) ?? null,
  setItem: async (k, v) => {
    memory.set(k, v);
  },
  removeItem: async (k) => {
    memory.delete(k);
  },
};

function browserKV(): KV {
  return {
    getItem: async (k) => window.localStorage.getItem(k),
    setItem: async (k, v) => {
      window.localStorage.setItem(k, v);
    },
    removeItem: async (k) => {
      window.localStorage.removeItem(k);
    },
  };
}

export const kvStore: KV =
  Platform.OS === 'web'
    ? typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
      ? browserKV()
      : memoryKV
    : (AsyncStorage as unknown as KV);
