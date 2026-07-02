/**
 * Button Component
 * Reusable button wrapping MUI Button with project-specific variants.
 * Based on: docs/specification/08_Component_Library.md
 */

import MuiButton from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

/**
 * @param {object} props
 * @param {string} props.label - Button text
 * @param {'primary' | 'secondary' | 'outlined' | 'text' | 'danger'} [props.variant='primary']
 * @param {'small' | 'medium' | 'large'} [props.size='medium']
 * @param {React.ReactNode} [props.icon] - Start icon
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {Function} [props.onClick]
 * @param {object} [props.sx] - Additional MUI sx styles
 */
const Button = ({
  label,
  variant = 'primary',
  size = 'medium',
  icon,
  loading = false,
  disabled = false,
  onClick,
  sx = {},
  ...rest
}) => {
  const getMuiVariant = () => {
    if (variant === 'outlined') return 'outlined';
    if (variant === 'text') return 'text';
    return 'contained';
  };

  const getMuiColor = () => {
    if (variant === 'danger') return 'error';
    if (variant === 'secondary') return 'secondary';
    return 'primary';
  };

  return (
    <MuiButton
      variant={getMuiVariant()}
      color={getMuiColor()}
      size={size}
      onClick={onClick}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : icon}
      sx={{ minWidth: 100, ...sx }}
      {...rest}
    >
      {label}
    </MuiButton>
  );
};

export default Button;
