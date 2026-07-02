/**
 * LoadingSkeleton Component
 * Displays skeleton placeholders while data is loading.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';

/**
 * @param {object} props
 * @param {'card' | 'table' | 'list' | 'stat'} [props.variant='card']
 * @param {number} [props.count=3] - Number of skeleton items to render
 * @param {object} [props.sx]
 */
const LoadingSkeleton = ({ variant = 'card', count = 3, sx = {} }) => {
  if (variant === 'stat') {
    return (
      <Grid container spacing={3} sx={sx}>
        {Array.from({ length: count }).map((_, i) => (
          <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
            <Skeleton variant="rounded" height={120} sx={{ borderRadius: 4 }} />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (variant === 'table') {
    return (
      <Box sx={sx}>
        {Array.from({ length: count }).map((_, i) => (
          <Box key={i} sx={{ display: 'flex', gap: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Skeleton variant="text" width="20%" />
            <Skeleton variant="text" width="30%" />
            <Skeleton variant="text" width="15%" />
            <Skeleton variant="rounded" width={80} height={24} />
          </Box>
        ))}
      </Box>
    );
  }

  if (variant === 'list') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, ...sx }}>
        {Array.from({ length: count }).map((_, i) => (
          <Box key={i} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Box sx={{ flex: 1 }}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </Box>
          </Box>
        ))}
      </Box>
    );
  }

  // Default: card
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, ...sx }}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={160} sx={{ borderRadius: 4 }} />
      ))}
    </Box>
  );
};

export default LoadingSkeleton;
