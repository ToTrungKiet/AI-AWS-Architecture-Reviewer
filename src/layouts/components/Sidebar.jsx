import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLanguage } from '../../contexts/LanguageContext';

const SIDEBAR_WIDTH = 260;

const MENU_ITEMS = [
  { key: 'dashboard', path: ROUTES.DASHBOARD, icon: <DashboardIcon /> },
  { key: 'uploadDiagram', path: ROUTES.UPLOAD, icon: <CloudUploadIcon /> },
  { key: 'reviewHistory', path: ROUTES.HISTORY, icon: <HistoryIcon /> },
  { key: 'settings', path: ROUTES.SETTINGS, icon: <SettingsIcon /> },
];

const SidebarContent = ({ activePath, onItemClick }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleNavigate = (path) => {
    navigate(path);
    if (onItemClick) onItemClick();
  };

  return (
    <List sx={{ pt: 3, px: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      {MENU_ITEMS.map((item) => {
        const isActive = activePath === item.path || (item.path !== '/' && activePath.startsWith(item.path));
        return (
          <ListItem key={item.key} disablePadding>
            <ListItemButton
              selected={isActive}
              onClick={() => handleNavigate(item.path)}
              sx={{
                borderRadius: '8px', // Rounded menu items
                py: 1.25,
                px: 2,
                transition: 'all 0.2s ease-in-out',
                '&.Mui-selected': {
                  bgcolor: 'primary.main', // Solid background for active
                  color: 'primary.contrastText',
                  boxShadow: '0 2px 4px rgba(255, 153, 0, 0.2)', // Subtle shadow matching primary color
                  '&:hover': { 
                    bgcolor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': { color: 'inherit' },
                },
                '&:not(.Mui-selected):hover': {
                  bgcolor: 'action.hover',
                  transform: 'translateX(4px)', // Better hover animation
                }
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive ? 'inherit' : 'text.secondary',
                  transition: 'color 0.2s',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                disableTypography
                primary={
                  <Typography
                    variant="body2"
                    sx={{ 
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? 'inherit' : 'text.primary',
                    }}
                  >
                    {t(`navigation.${item.key}`)}
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};

const Sidebar = ({ mobileOpen, onMobileClose }) => {
  const location = useLocation();

  return (
    <Box
      component="nav"
      sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}
      aria-label="application navigation"
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: SIDEBAR_WIDTH,
            bgcolor: 'background.paper',
            borderRight: '1px solid',
            borderColor: 'divider',
            boxShadow: '4px 0 24px rgba(0,0,0,0.05)',
          },
        }}
      >
        <Box sx={{ height: 'var(--header-height, 64px)' }} />
        <SidebarContent activePath={location.pathname} onItemClick={onMobileClose} />
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: SIDEBAR_WIDTH,
            bgcolor: 'background.paper',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
        open
      >
        <Box sx={{ height: 'var(--header-height, 64px)' }} />
        <SidebarContent activePath={location.pathname} />
      </Drawer>
    </Box>
  );
};

export default Sidebar;
