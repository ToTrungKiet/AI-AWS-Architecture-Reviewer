/**
 * ErrorState Component
 * Displayed when a data fetch or action fails.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ErrorIcon from '@mui/icons-material/Error';
import RefreshIcon from '@mui/icons-material/Refresh';

/**
 * @param {object} props
 * @param {string} [props.title='Something went wrong']
 * @param {string} [props.message] - Error description shown to user
 * @param {Function} [props.onRetry] - If provided, renders a Retry button
 * @param {object} [props.sx]
 */
const ErrorState = ({
  title = 'Something went wrong',
  message,
  onRetry,
  sx = {},
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        py: 8,
        px: 3,
        ...sx,
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          bgcolor: 'error.light',
          opacity: 0.15,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
          position: 'relative',
        }}
      >
        <ErrorIcon
          sx={{
            fontSize: 40,
            color: 'error.main',
            position: 'absolute',
            opacity: 1 / 0.15,
          }}
        />
      </Box>
      <Typography variant="h5" fontWeight={600} color="text.primary" gutterBottom>
        {title}
      </Typography>
      {message && (
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360, mb: 3 }}>
          {message}
        </Typography>
      )}
      {onRetry && (
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          sx={{ borderRadius: 3 }}
        >
          Retry
        </Button>
      )}
    </Box>
  );
};

export default ErrorState;
