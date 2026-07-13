/**
 * PageHeader Component
 * Consistent page title, subtitle, breadcrumb, and optional action area.
 * Based on: docs/specification/08_Component_Library.md
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * @param {object} props
 * @param {string} props.title - Page title
 * @param {string} [props.subtitle] - Supporting description
 * @param {Array<{ label: string, href?: string }>} [props.breadcrumbs]
 * @param {React.ReactNode} [props.action] - Right-side action button/content
 * @param {object} [props.sx]
 */
const PageHeader = ({ title, subtitle, breadcrumbs, action, sx = {} }) => {
  const { t } = useLanguage();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'center' },
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        gap: 1.5,
        mb: 3,
        ...sx,
      }}
    >
      <Box>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs sx={{ mb: 1 }} aria-label="breadcrumb">
            {breadcrumbs.map((crumb, index) =>
              crumb.href ? (
                <Link
                  key={index}
                  component={RouterLink}
                  to={crumb.href}
                  underline="hover"
                  color="text.secondary"
                  variant="body2"
                >
                  {crumb.label === 'Home' ? t('common.dashboard') : crumb.label === 'Review History' ? t('common.reviewHistory') : crumb.label === 'Settings' ? t('common.settings') : crumb.label === 'Report Detail' ? t('common.report') : crumb.label}
                </Link>
              ) : (
                <Typography key={index} variant="body2" color="text.primary">
                  {crumb.label === 'Home' ? t('common.dashboard') : crumb.label === 'Review History' ? t('common.reviewHistory') : crumb.label === 'Settings' ? t('common.settings') : crumb.label === 'Report Detail' ? t('common.report') : crumb.label}
                </Typography>
              )
            )}
          </Breadcrumbs>
        )}
        <Typography variant="h2" fontWeight={700} color="text.primary">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
    </Box>
  );
};

export default PageHeader;
