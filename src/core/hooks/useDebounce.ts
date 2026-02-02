import { useCallback, useEffect, useState } from 'react';

export const useDebounce = (givenDelay?: number) => {
  const delay = givenDelay || 250;
  const [value, setValue] = useState<string | null>(null);
  const [debouncedValue, setDebouncedValue] = useState<string | null>(null);

  const onSetValue = useCallback((value: string) => {
    setValue(value);
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return { debouncedValue, onSetValue };
};
