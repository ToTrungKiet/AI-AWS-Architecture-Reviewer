/**
 * SearchBar Component
 * Text input with debounce, clear button, and search icon.
 * Based on: docs/specification/08_Component_Library.md
 */

import { useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import useDebounce from '../../hooks/useDebounce';
import { useEffect } from 'react';

/**
 * @param {object} props
 * @param {string} [props.placeholder='Search...']
 * @param {Function} props.onSearch - Called with debounced value
 * @param {number} [props.debounceMs=300]
 * @param {object} [props.sx]
 */
const SearchBar = ({
  placeholder = 'Search...',
  onSearch,
  debounceMs = 300,
  sx = {},
}) => {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, debounceMs);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedValue);
    }
  }, [debouncedValue, onSearch]);

  const handleClear = () => {
    setValue('');
  };

  return (
    <TextField
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      size="small"
      sx={{ minWidth: 280, ...sx }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton size="small" onClick={handleClear} aria-label="Clear search">
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        },
      }}
      aria-label="Search"
    />
  );
};

export default SearchBar;
