/**
 * Input Component
 * Reusable controlled text input wrapping MUI TextField.
 * Based on: docs/specification/08_Component_Library.md
 */

import TextField from '@mui/material/TextField';

/**
 * @param {object} props
 * @param {string} props.label
 * @param {string} [props.value]
 * @param {Function} [props.onChange]
 * @param {string} [props.placeholder]
 * @param {string} [props.error] - Error message string
 * @param {boolean} [props.disabled=false]
 * @param {'text' | 'email' | 'password' | 'number'} [props.type='text']
 * @param {boolean} [props.multiline=false]
 * @param {number} [props.rows=4]
 * @param {React.ReactNode} [props.startAdornment]
 * @param {React.ReactNode} [props.endAdornment]
 * @param {object} [props.sx]
 */
const Input = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  type = 'text',
  multiline = false,
  rows = 4,
  startAdornment,
  endAdornment,
  sx = {},
  ...rest
}) => {
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error}
      disabled={disabled}
      type={type}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      fullWidth
      variant="outlined"
      slotProps={{
        input: {
          startAdornment: startAdornment || undefined,
          endAdornment: endAdornment || undefined,
        },
      }}
      sx={sx}
      {...rest}
    />
  );
};

export default Input;
