/**
 * ProgressBar Component
 * Displays linear or circular progress for upload and processing states.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

/**
 * @param {object} props
 * @param {'linear' | 'circular'} [props.variant='linear']
 * @param {number} [props.value] - 0-100 for determinate, omit for indeterminate
 * @param {string} [props.label] - Optional label shown below the bar
 * @param {'primary' | 'secondary' | 'success' | 'warning' | 'error'} [props.color='primary']
 * @param {object} [props.sx]
 */
const ProgressBar = ({ variant = 'linear', value, label, color = 'primary', sx = {} }) => {
  const isDeterminate = typeof value === 'number';
  const progressVariant = isDeterminate ? 'determinate' : 'indeterminate';

  if (variant === 'circular') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, ...sx }}>
        <CircularProgress
          variant={progressVariant}
          value={value}
          color={color}
          size={48}
        />
        {label && (
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
        )}
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', ...sx }}>
      <LinearProgress
        variant={progressVariant}
        value={value}
        color={color}
        sx={{ borderRadius: 999, height: 6 }}
      />
      {(label || isDeterminate) && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
          {label && (
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
          )}
          {isDeterminate && (
            <Typography variant="caption" color="text.secondary">
              {Math.round(value)}%
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default ProgressBar;
