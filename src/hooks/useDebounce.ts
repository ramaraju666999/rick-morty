import { useState, useEffect } from 'react';
import { DEBOUNCE_DELAY_MS } from '../constants/api';

/**
 * Delays updating the returned value until the input stops changing
 * for `delay` milliseconds.  Keeps the API request count low while
 * the user types in the name filter.
 */
const useDebounce = <T>(value: T, delay: number = DEBOUNCE_DELAY_MS): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
