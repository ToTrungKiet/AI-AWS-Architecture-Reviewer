import React, { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CloudCircleIcon from '@mui/icons-material/CloudCircle';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeContext } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';

const headerDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

const Header = ({ onMenuClick }) => {
  const { isDarkMode, toggleTheme } = useThemeContext();

  const {
    t,
    currentLanguage,
    changeLanguage,
  } = useLanguage();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.pageYOffset > 8);

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    onScroll();

    return () =>
      window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: 'transparent',
        color: (theme) => theme.palette.text.primary,

        zIndex: (theme) =>
          theme.zIndex.drawer + 1,

        height:
          'var(--header-height, 64px)',

        borderRadius: 0,

        top: 0,
        left: 0,
        right: 0,

        width: '100%',
        maxWidth: '100%',

        m: 0,

        boxShadow: 'none',

        backdropFilter:
          'saturate(1.05) blur(6px)',

        borderBottom: scrolled
          ? '1px solid var(--color-border-soft, rgba(214,207,194,0.35))'
          : '1px solid transparent',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: '64px !important',

          /*
           * Desktop:
           * - Logo bắt đầu tại 28px
           * - Sidebar icon cũng bắt đầu tại 28px
           */
          pl: {
            xs: 2,
            md: 3.5,
          },

          pr: {
            xs: 2,
            md: 3,
          },
        }}
      >
        {/* Mobile menu button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{
            mr: 2,

            display: {
              md: 'none',
            },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo and Brand */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',

            /*
             * 28px icon + 12px khoảng cách:
             * 28 + 28 + 12 = 68px.
             * Tên website bắt đầu đúng trục với chữ menu.
             */
            gap: 1.5,

            flexGrow: 1,
            minWidth: 0,
          }}
        >
          <CloudCircleIcon
            sx={{
              flexShrink: 0,

              width: 28,
              height: 28,

              color: 'primary.main',
              fontSize: 28,
            }}
          />

          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              display: {
                xs: 'none',
                sm: 'block',
              },

              m: 0,

              fontFamily:
                headerDisplayFont,

              fontSize: '1rem',
              lineHeight: 1.4,

              fontWeight: 750,

              letterSpacing:
                '-0.025em',

              color: 'text.primary',
            }}
          >
            {t('common.appTitle') ||
              'AI AWS Architecture Reviewer'}
          </Typography>
        </Box>

        {/* Right Actions */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',

            gap: {
              xs: 0.75,
              sm: 1.5,
            },
          }}
        >
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={() =>
              changeLanguage(
                currentLanguage === 'vi'
                  ? 'en'
                  : 'vi'
              )
            }
            sx={{
              minWidth: 60,

              fontFamily:
                headerDisplayFont,

              fontWeight: 700,

              letterSpacing:
                '-0.01em',

              textTransform:
                'uppercase',
            }}
          >
            {currentLanguage === 'vi'
              ? 'EN'
              : 'VI'}
          </Button>

          <IconButton
            color="inherit"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <LightModeIcon />
            ) : (
              <DarkModeIcon />
            )}
          </IconButton>

          <IconButton
            color="inherit"
            aria-label="Notifications"
          >
            <Badge
              badgeContent={3}
              color="primary"
            >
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

              fontFamily:
                headerDisplayFont,

              fontWeight: 700,

              fontSize: '0.875rem',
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
