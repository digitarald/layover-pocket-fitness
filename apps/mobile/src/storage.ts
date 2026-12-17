import store from 'expo-sqlite/kv-store';

export const read = (key: string) => store.getItemSync(key);
export const write = (key: string, value: string) => store.setItemSync(key, value);
