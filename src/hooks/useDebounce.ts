import { useEffect, useState } from 'react';

export function useDebounceSetter<T>(
  value: T,
  delay = 700,
  options?: { disabled?: boolean; onChange?: (prev: T, next: T) => void },
) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!options?.disabled) {
        options?.onChange?.(debouncedValue, value);
        setDebouncedValue(value);
      }
    }, delay || 500);

    return () => {
      clearTimeout(timer);
    };

    // eslint-disable-next-line
  }, [value, delay]);

  const setter = (_value: T) => {
    options?.onChange?.(debouncedValue, _value);
    setDebouncedValue(_value);
  };

  return [debouncedValue, setter] as const;
}
