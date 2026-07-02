/**
 * useDebounce Hook
 * Delays updating a value until the user has stopped typing/interacting.
 * Used by SearchBar to prevent excessive API calls.
 * Based on: docs/specification/06_Project_Structure.md
 */

import { useEffect, useState } from 'react';

/**
 * @param {any} value - The value to debounce
 * @param {number} [delay=300] - Delay in milliseconds
 * @returns {any} Debounced value
 */
const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
