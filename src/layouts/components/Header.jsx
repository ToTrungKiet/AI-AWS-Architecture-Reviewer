import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CloudCircleIcon from '@mui/icons-material/CloudCircle';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeContext } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

const Header = ({ onMenuClick }) => {
  const { isDarkMode, toggleTheme } = useThemeContext();
  const { t } = useLanguage();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: '#1F2937',
        color: '#FFFFFF',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        height: 'var(--header-height, 64px)',
        // Guarantee full-width — override any theme border-radius
        borderRadius: 0,
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        maxWidth: '100%',
        margin: 0,
        boxShadow: '0 1px 3px 0 rgba(0,0,0,0.15)',
        backgroundImage: 'none',
      }}
    >
      <Toolbar sx={{ minHeight: '64px !important', px: { xs: 2, md: 3 } }}>
        {/* Mobile menu button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 2, display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo and Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <CloudCircleIcon sx={{ color: 'primary.main', fontSize: 32 }} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ fontWeight: 600, display: { xs: 'none', sm: 'block' }, letterSpacing: '-0.02em' }}
          >
            {t('common.appTitle') || 'AI AWS Architecture Reviewer'}
          </Typography>
        </Box>

        {/* Right Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          <IconButton color="inherit" onClick={toggleTheme} aria-label="Toggle theme">
            {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          <IconButton color="inherit" aria-label="Notifications">
            <Badge badgeContent={3} color="primary">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <Avatar
            alt="User Avatar"
            src=""
            sx={{
              width: 36,
              height: 36,
              bgcolor: 'primary.main',
              ml: 1,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem'
            }}
          >
            AD
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
