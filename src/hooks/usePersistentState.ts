import { useEffect, useRef, useState, Dispatch, SetStateAction } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function usePersistentState<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initialValue);
  const loaded = useRef(false);

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(key)
      .then(saved => {
        if (!active) return;
        if (saved !== null) setValue(JSON.parse(saved));
        loaded.current = true;
      })
      .catch(() => {
        loaded.current = true;
      });

    return () => {
      active = false;
    };
  }, [key]);

  useEffect(() => {
    if (loaded.current) {
      AsyncStorage.setItem(key, JSON.stringify(value)).catch(console.error);
    }
  }, [key, value]);

  return [value, setValue];
}
