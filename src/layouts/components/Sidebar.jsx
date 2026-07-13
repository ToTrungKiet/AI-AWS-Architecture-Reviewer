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

import DashboardIcon from '@mui/icons-material/Dashboard';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLanguage } from '../../contexts/LanguageContext';

/*
 * Tăng từ 260px lên 320px để đường viền Sidebar
 * nằm sau toàn bộ tên "AI AWS Architecture Reviewer".
 */
const SIDEBAR_WIDTH = 320;

const sidebarDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

const MENU_ITEMS = [
  {
    key: 'dashboard',
    path: ROUTES.DASHBOARD,
    icon: <DashboardIcon />,
  },
  {
    key: 'uploadDiagram',
    path: ROUTES.UPLOAD,
    icon: <CloudUploadIcon />,
  },
  {
    key: 'reviewHistory',
    path: ROUTES.HISTORY,
    icon: <HistoryIcon />,
  },
  {
    key: 'settings',
    path: ROUTES.SETTINGS,
    icon: <SettingsIcon />,
  },
];

const SidebarContent = ({
  activePath,
  onItemClick,
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleNavigate = (path) => {
    navigate(path);

    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <List
      sx={{
        pt: 3,
        px: 1,

        display: 'flex',
        flexDirection: 'column',
        gap: 0.75,
      }}
    >
      {MENU_ITEMS.map((item) => {
        const isActive =
          activePath === item.path ||
          (item.path !== '/' &&
            activePath.startsWith(item.path));

        return (
          <ListItem
            key={item.key}
            disablePadding
          >
            <ListItemButton
              selected={isActive}
              onClick={() =>
                handleNavigate(item.path)
              }
              sx={{
                width: '100%',
                minHeight: 52,

                borderRadius: '10px',

                py: 1.35,
                px: 2.5,

                transition:
                  'background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',

                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',

                  boxShadow:
                    '0 4px 14px rgba(255, 153, 0, 0.22)',

                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },

                  '& .MuiListItemIcon-root': {
                    color: 'inherit',
                  },

                  '& .MuiTypography-root': {
                    color: 'inherit',
                  },
                },

                '&:not(.Mui-selected):hover': {
                  bgcolor: 'action.hover',
                  transform: 'translateX(3px)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  width: 40,
                  minWidth: 40,
                  height: 28,

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',

                  color: isActive
                    ? 'inherit'
                    : 'text.secondary',

                  transition:
                    'color 0.2s ease, transform 0.2s ease',

                  '& .MuiSvgIcon-root': {
                    width: 28,
                    height: 28,
                    fontSize: 28,
                    flexShrink: 0,
                  },
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                disableTypography
                sx={{
                  m: 0,
                  minWidth: 0,
                }}
                primary={
                  <Typography
                    sx={{
                      fontFamily: sidebarDisplayFont,

                      fontSize: {
                        xs: '0.98rem',
                        md: '1rem',
                      },

                      lineHeight: 1.4,

                      fontWeight: isActive
                        ? 750
                        : 700,

                      letterSpacing: '-0.015em',

                      color: isActive
                        ? 'inherit'
                        : 'text.primary',

                      whiteSpace: 'nowrap',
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

const Sidebar = ({
  mobileOpen,
  onMobileClose,
}) => {
  const location = useLocation();

  return (
    <Box
      component="nav"
      sx={{
        width: {
          md: SIDEBAR_WIDTH,
        },

        flexShrink: {
          md: 0,
        },
      }}
      aria-label="application navigation"
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: {
            xs: 'block',
            md: 'none',
          },

          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: SIDEBAR_WIDTH,

            bgcolor: 'background.paper',

            borderRight: '1px solid',
            borderColor: 'divider',

            boxShadow:
              '4px 0 24px rgba(0, 0, 0, 0.08)',
          },
        }}
      >
        <Box
          sx={{
            height:
              'var(--header-height, 64px)',
          }}
        />

        <SidebarContent
          activePath={location.pathname}
          onItemClick={onMobileClose}
        />
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: {
            xs: 'none',
            md: 'block',
          },

          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: SIDEBAR_WIDTH,

            bgcolor: 'background.paper',

            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Box
          sx={{
            height:
              'var(--header-height, 64px)',
          }}
        />

        <SidebarContent
          activePath={location.pathname}
        />
      </Drawer>
    </Box>
  );
};

export default Sidebar;
