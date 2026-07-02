/**
 * EmptyState Component
 * Displayed when a list or table has no data.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InboxIcon from '@mui/icons-material/Inbox';

/**
 * @param {object} props
 * @param {string} [props.title='No data found']
 * @param {string} [props.description]
 * @param {React.ReactNode} [props.action] - Optional CTA button
 * @param {React.ReactNode} [props.icon] - Custom icon override
 * @param {object} [props.sx]
 */
const EmptyState = ({
  title = 'No data found',
  description,
  action,
  icon,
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
          bgcolor: 'action.hover',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        {icon || <InboxIcon sx={{ fontSize: 40, color: 'text.disabled' }} />}
      </Box>
      <Typography variant="h5" fontWeight={600} color="text.primary" gutterBottom>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360, mb: 3 }}>
          {description}
        </Typography>
      )}
      {action}
    </Box>
  );
};

export default EmptyState;
