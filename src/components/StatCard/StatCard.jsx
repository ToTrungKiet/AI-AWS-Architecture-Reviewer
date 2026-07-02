/**
 * StatCard Component
 * Displays a dashboard statistic with icon, value, label, and optional trend.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MuiCard from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

/**
 * @param {object} props
 * @param {string} props.title - Label for the statistic
 * @param {string | number} props.value - The main numeric value
 * @param {React.ReactNode} props.icon - MUI icon element
 * @param {'primary' | 'success' | 'warning' | 'error' | 'info'} [props.color='primary']
 * @param {string} [props.trend] - Optional trend text (e.g., "+12% this week")
 * @param {object} [props.sx]
 */
const StatCard = ({ title, value, icon, color = 'primary', trend, sx = {} }) => {
  return (
    <MuiCard
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0px 1px 3px rgba(0,0,0,0.06)',
        transition: 'box-shadow 200ms ease',
        '&:hover': { boxShadow: '0px 4px 16px rgba(0,0,0,0.08)' },
        ...sx,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500} gutterBottom>
              {title}
            </Typography>
            <Typography variant="h3" fontWeight={700} color="text.primary">
              {value}
            </Typography>
            {trend && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                {trend}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              bgcolor: `${color}.main`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.15,
              flexShrink: 0,
              position: 'relative',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                color: `${color}.main`,
                opacity: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {icon}
            </Box>
          </Box>
        </Box>
      </CardContent>
    </MuiCard>
  );
};

export default StatCard;
