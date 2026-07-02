/**
 * Select Component
 * Reusable dropdown select wrapping MUI Select.
 * Based on: docs/specification/08_Component_Library.md
 */

import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MuiSelect from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';

/**
 * @param {object} props
 * @param {string} props.label
 * @param {any} props.value
 * @param {Function} props.onChange
 * @param {Array<{ value: any, label: string }>} props.options
 * @param {string} [props.error]
 * @param {boolean} [props.disabled=false]
 * @param {object} [props.sx]
 */
const Select = ({ label, value, onChange, options = [], error, disabled = false, sx = {} }) => {
  const labelId = `select-label-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <FormControl fullWidth error={Boolean(error)} disabled={disabled} sx={sx}>
      <InputLabel id={labelId}>{label}</InputLabel>
      <MuiSelect labelId={labelId} value={value} onChange={onChange} label={label}>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default Select;
