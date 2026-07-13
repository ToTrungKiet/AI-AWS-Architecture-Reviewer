import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import ErrorIcon from '@mui/icons-material/Error';
import CircularProgress from '@mui/material/CircularProgress';
import { keyframes } from '@mui/system';

import PageHeader from '../../components/PageHeader/PageHeader';
import Hero from '../../components/Hero/Hero';
import WelcomeBanner from '../../features/dashboard/components/WelcomeBanner';
import StatisticsGrid from '../../features/dashboard/components/StatisticsGrid';
import QuickActions from '../../features/dashboard/components/QuickActions';
import RecentReviews from '../../features/dashboard/components/RecentReviews';
import SystemStatus from '../../features/dashboard/components/SystemStatus';
import ReviewWorkflow from '../../features/dashboard/components/ReviewWorkflow';

import { ROUTES } from '../../constants/routes';
import { useLanguage } from '../../contexts/LanguageContext';
import useDashboard from '../../features/dashboard/hooks/useDashboard';

/* ─────────────────────────────────────────────────────────────
   Animations
───────────────────────────────────────────────────────────── */

const pageReveal = keyframes`
  0% {
    opacity: 0;
    transform: translateY(46px) scale(0.96);
    filter: blur(10px);
  }

  70% {
    opacity: 1;
    transform: translateY(-6px) scale(1.012);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
`;

const headerDrop = keyframes`
  0% {
    opacity: 0;
    transform: translateY(-50px);
    filter: blur(8px);
  }

  65% {
    opacity: 1;
    transform: translateY(7px);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const welcomePop = keyframes`
  0% {
    opacity: 0;
    transform: translateX(-75px) rotate(-1.5deg) scale(0.92);
  }

  65% {
    opacity: 1;
    transform: translateX(10px) rotate(0.5deg) scale(1.02);
  }

  100% {
    opacity: 1;
    transform: translateX(0) rotate(0) scale(1);
  }
`;

const heroReveal = keyframes`
  0% {
    opacity: 0;
    transform: translateX(90px) scale(0.88);
    filter: blur(14px);
  }

  60% {
    opacity: 1;
    transform: translateX(-10px) scale(1.025);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
`;

const imageFloat = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(0deg) scale(1);
  }

  25% {
    transform: translateY(-9px) rotate(0.6deg) scale(1.015);
  }

  50% {
    transform: translateY(-17px) rotate(-0.5deg) scale(1.03);
  }

  75% {
    transform: translateY(-7px) rotate(0.4deg) scale(1.015);
  }
`;

const shimmerMove = keyframes`
  0% {
    transform: translateX(-160%) skewX(-18deg);
  }

  100% {
    transform: translateX(420%) skewX(-18deg);
  }
`;

const backgroundPulse = keyframes`
  0%, 100% {
    opacity: 0.45;
    transform: scale(1);
  }

  50% {
    opacity: 0.8;
    transform: scale(1.14);
  }
`;

const dashboardBodyFont =
  '"Inter", "Segoe UI Variable Text", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

const dashboardDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

const DashboardPage = () => {
  const { t } = useLanguage();

  const {
    stats,
    recentReviews,
    isLoading,
    error,
    isNetworkError,
  } = useDashboard();

  const translatedGetStarted = t('dashboard.getStarted');
  const getStartedLabel =
    !translatedGetStarted ||
    translatedGetStarted === 'dashboard.getStarted' ||
    translatedGetStarted === 'getStarted'
      ? 'Get started'
      : translatedGetStarted;

  return (
    <Box
      sx={{
        width: '100%',
        minWidth: 0,
        pb: 5,
        overflow: 'hidden',
        bgcolor: 'background.default',
        color: 'text.primary',
        fontFamily: dashboardBodyFont,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',

        /* Font nội dung */
        '& .MuiTypography-body1, & .MuiTypography-body2, & .MuiTypography-caption, & .MuiLink-root, & .MuiBreadcrumbs-root, & .MuiTableCell-root, & .MuiInputBase-root, & .MuiFormLabel-root, & .MuiChip-root, & p, & span, & a, & input, & textarea, & label':
          {
            fontFamily: `${dashboardBodyFont} !important`,
            fontFeatureSettings: '"kern" 1, "liga" 1, "calt" 1',
          },

        /* Font tiêu đề và nút */
        '& h1, & h2, & h3, & h4, & h5, & h6, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & .MuiButton-root':
          {
            fontFamily: `${dashboardDisplayFont} !important`,
            fontFeatureSettings: '"kern" 1, "liga" 1',
          },

        animation: `${pageReveal} 900ms cubic-bezier(0.16, 1, 0.3, 1) both`,

        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
        },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1440px',
          mx: 'auto',

          px: {
            xs: 2,
            sm: 3,
            md: 4,
          },
        }}
      >
        {/* Page Header - đã bỏ nút Upload Diagram */}
        <Box
          sx={{
            animation: `${headerDrop} 850ms cubic-bezier(0.16, 1, 0.3, 1) both`,

            '& .MuiTypography-root, & .MuiBreadcrumbs-root, & .MuiLink-root': {
              color: (theme) =>
                `${theme.palette.mode === 'dark' ? '#FFFFFF' : '#111111'} !important`,
            },

            '& .MuiTypography-body2, & .MuiTypography-caption': {
              color: (theme) =>
                `${theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.72)'
                  : 'rgba(17, 17, 17, 0.68)'} !important`,
            },

            /* Tăng cỡ chữ PageHeader */
            '& h1, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3':
              {
                fontSize: {
                  xs: '1.8rem',
                  sm: '2.05rem',
                  md: '2.35rem',
                },
                lineHeight: 1.18,
                fontWeight: '800 !important',
                letterSpacing: '-0.025em',
              },

            '& .MuiTypography-body1': {
              fontSize: {
                xs: '0.98rem',
                md: '1.05rem',
              },
            },

            '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root .MuiTypography-root, & .MuiBreadcrumbs-root .MuiLink-root':
              {
                fontSize: {
                  xs: '0.9rem',
                  md: '0.98rem',
                },
              },

            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
          }}
        >
          <PageHeader
            title={t('common.dashboard')}
            subtitle={t('dashboard.welcomeSubtitle')}
          />
        </Box>

        <Stack
          spacing={{
            xs: 2.5,
            md: 3,
          }}
          sx={{
            mt: 0.5,
            width: '100%',
            minWidth: 0,
          }}
        >
          {/* Welcome Banner với nền mới */}
          <Box
            sx={(theme) => ({
              position: 'relative',
              width: '100%',
              minWidth: 0,
              overflow: 'hidden',
              borderRadius: 4,

              background:
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, #111c44 0%, #25225f 50%, #421b6e 100%)'
                  : 'linear-gradient(135deg, #eaf3ff 0%, #eeefff 50%, #f5ecff 100%)',

              border: '1px solid',

              borderColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(129, 140, 248, 0.3)'
                  : 'rgba(99, 102, 241, 0.2)',

              boxShadow:
                theme.palette.mode === 'dark'
                  ? '0 22px 50px rgba(2, 6, 23, 0.45)'
                  : '0 20px 44px rgba(79, 70, 229, 0.12)',

              animation: `${welcomePop} 950ms 120ms cubic-bezier(0.16, 1, 0.3, 1) both`,

              transition:
                'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 320ms ease, border-color 320ms ease',

              '&::before': {
                content: '""',
                position: 'absolute',
                width: 260,
                height: 260,
                top: -150,
                right: -70,
                borderRadius: '50%',

                background:
                  theme.palette.mode === 'dark'
                    ? 'radial-gradient(circle, rgba(129, 140, 248, 0.38) 0%, rgba(129, 140, 248, 0) 70%)'
                    : 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(99, 102, 241, 0) 70%)',

                animation: `${backgroundPulse} 4s ease-in-out infinite`,
                pointerEvents: 'none',
              },

              '&::after': {
                content: '""',
                position: 'absolute',
                width: 210,
                height: 210,
                bottom: -135,
                left: 25,
                borderRadius: '50%',

                background:
                  theme.palette.mode === 'dark'
                    ? 'radial-gradient(circle, rgba(192, 132, 252, 0.28) 0%, rgba(192, 132, 252, 0) 70%)'
                    : 'radial-gradient(circle, rgba(168, 85, 247, 0.16) 0%, rgba(168, 85, 247, 0) 70%)',

                animation: `${backgroundPulse} 5s 600ms ease-in-out infinite`,
                pointerEvents: 'none',
              },

              '& > *': {
                position: 'relative',
                zIndex: 1,
                background: 'transparent !important',
              },

              '& .MuiPaper-root, & .MuiCard-root': {
                background: 'transparent !important',
                backgroundColor: 'transparent !important',
                boxShadow: 'none !important',
                color: 'text.primary',
              },

              '& .MuiTypography-root': {
                color: (theme) =>
                  `${theme.palette.mode === 'dark' ? '#FFFFFF' : '#111111'} !important`,
              },

              '& .MuiTypography-body2, & .MuiTypography-caption': {
                color: (theme) =>
                  `${theme.palette.mode === 'dark'
                    ? 'rgba(255, 255, 255, 0.76)'
                    : 'rgba(17, 17, 17, 0.72)'} !important`,
              },

              /* Tăng cỡ chữ Welcome Banner */
              '& .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & h2, & h3':
                {
                  fontSize: {
                    xs: '1.35rem',
                    sm: '1.55rem',
                    md: '1.75rem',
                  },
                  lineHeight: 1.22,
                  fontWeight: '800 !important',
                  letterSpacing: '-0.02em',
                },

              '& .MuiTypography-body1': {
                fontSize: {
                  xs: '0.98rem',
                  md: '1.05rem',
                },
                lineHeight: 1.7,
                letterSpacing: '-0.005em',
              },

              '& .MuiTypography-body2, & .MuiTypography-caption': {
                fontSize: {
                  xs: '0.9rem',
                  md: '0.96rem',
                },
              },

              /* Nút Lịch sử đánh giá trong WelcomeBanner */
              '& .MuiButton-outlined': {
                backgroundColor: '#000000 !important',
                color: '#FFFFFF !important',
                borderColor: '#000000 !important',
                minHeight: 50,
                px: 3,
                fontSize: {
                  xs: '0.95rem',
                  md: '1.02rem',
                },
                fontWeight: 700,
                fontFamily: dashboardDisplayFont,
                letterSpacing: '-0.01em',
                textTransform: 'none',
                boxShadow: '0 10px 24px rgba(0, 0, 0, 0.18)',

                '& .MuiSvgIcon-root': {
                  color: '#FFFFFF !important',
                },

                '&:hover': {
                  backgroundColor: '#1A1A1A !important',
                  color: '#FFFFFF !important',
                  borderColor: '#1A1A1A !important',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 14px 30px rgba(0, 0, 0, 0.24)',
                },

                '&:active': {
                  backgroundColor: '#2A2A2A !important',
                  transform: 'translateY(0)',
                },
              },

              '& .MuiButton-contained': {
                minHeight: 50,
                px: 3,
                fontSize: {
                  xs: '0.95rem',
                  md: '1.02rem',
                },
                fontWeight: 700,
                fontFamily: dashboardDisplayFont,
                letterSpacing: '-0.01em',
                textTransform: 'none',
              },

              '&:hover': {
                transform: 'translateY(-8px) scale(1.01)',

                boxShadow:
                  theme.palette.mode === 'dark'
                    ? '0 32px 70px rgba(2, 6, 23, 0.58)'
                    : '0 30px 64px rgba(79, 70, 229, 0.2)',

                borderColor:
                  theme.palette.mode === 'dark'
                    ? 'rgba(165, 180, 252, 0.55)'
                    : 'rgba(99, 102, 241, 0.38)',
              },

              '@media (prefers-reduced-motion: reduce)': {
                animation: 'none',

                '&::before, &::after': {
                  animation: 'none',
                },

                '&:hover': {
                  transform: 'none',
                },
              },
            })}
          >
            <WelcomeBanner />
          </Box>

          {/* Hero */}
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              minWidth: 0,
              mt: {
                xs: '12px !important',
                md: '16px !important',
              },
              overflow: 'hidden',
              borderRadius: 4,

              animation: `${heroReveal} 1100ms 220ms cubic-bezier(0.16, 1, 0.3, 1) both`,

              transition:
                'transform 350ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 350ms ease',

              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-35%',
                width: '18%',
                height: '100%',

                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26), transparent)',

                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
                animation: `${shimmerMove} 4.2s 1s ease-in-out infinite`,
              },

              '&:hover': {
                transform: 'translateY(-9px) scale(1.012)',
                boxShadow: '0 30px 70px rgba(15, 23, 42, 0.24)',
              },

              '& img': {
                animation: `${imageFloat} 5s ease-in-out infinite`,
                transformOrigin: 'center',

                transition:
                  'filter 300ms ease, transform 300ms ease',
              },

              '&:hover img': {
                filter:
                  'drop-shadow(0 24px 25px rgba(0, 0, 0, 0.24))',
              },

              /* Hero text: light mode đen, dark mode trắng */
              '& h1, & h2, & h3, & h4, & p, & a, & span, & .MuiTypography-root, & .MuiLink-root':
                {
                  color: (theme) =>
                    `${theme.palette.mode === 'dark'
                      ? '#FFFFFF'
                      : '#111111'} !important`,
                },

              /* Tăng cỡ chữ Hero */
              '& h1, & .MuiTypography-h1': {
                fontSize: {
                  xs: '2rem',
                  sm: '2.5rem',
                  md: '3rem',
                },
                lineHeight: 1.12,
                fontWeight: '800 !important',
                letterSpacing: '-0.045em',
              },

              '& h2, & .MuiTypography-h2, & h3, & .MuiTypography-h3': {
                fontSize: {
                  xs: '1.8rem',
                  sm: '2.2rem',
                  md: '2.7rem',
                },
                lineHeight: 1.16,
                fontWeight: '800 !important',
                letterSpacing: '-0.035em',
              },

              /* Dòng FEATURED/nhãn phụ */
              '& .MuiTypography-overline, & [class*="category"], & [class*="eyebrow"]':
                {
                  color: (theme) =>
                    `${theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.68)'
                      : 'rgba(17, 17, 17, 0.58)'} !important`,
                  fontSize: {
                    xs: '0.78rem',
                    md: '0.86rem',
                  },
                  letterSpacing: '0.14em',
                  fontWeight: '800 !important',
                },

              /* CTA dạng link hoặc button */
              '& a, & .MuiLink-root, & .MuiButton-root': {
                color: (theme) =>
                  `${theme.palette.mode === 'dark'
                    ? '#FFFFFF'
                    : '#111111'} !important`,
              },

              '& a svg, & .MuiLink-root svg, & .MuiButton-root .MuiSvgIcon-root':
                {
                  color: 'inherit !important',
                },

              '& .MuiButton-root': {
                minHeight: 48,

                px: {
                  xs: 3,
                  sm: 4,
                },

                py: 1.25,

                fontSize: {
                  xs: '1rem',
                  sm: '1.1rem',
                },

                fontWeight: 700,
                fontFamily: dashboardDisplayFont,
                letterSpacing: '-0.01em',
                borderRadius: '12px',

                transition:
                  'transform 220ms ease, box-shadow 220ms ease',

                '&:hover': {
                  transform: 'translateY(-4px) scale(1.06)',
                  boxShadow:
                    '0 16px 34px rgba(0, 0, 0, 0.26)',
                },

                '&:active': {
                  transform: 'translateY(-1px) scale(0.98)',
                },
              },

              '@media (prefers-reduced-motion: reduce)': {
                animation: 'none',

                '&::after': {
                  animation: 'none',
                },

                '& img': {
                  animation: 'none',
                },

                '&:hover': {
                  transform: 'none',
                },
              },
            }}
          >
            <Hero
              category={t('dashboard.featured') || 'Feature'}
              title="AI AWS Architecture Reviewer"
              ctaText={getStartedLabel}
              ctaTo={ROUTES.UPLOAD}
              imageSrc="/anh.jpg"
            />
          </Box>

          {/* Overview */}
          <AnimatedSection delay={320}>
            <Box
              component="section"
              sx={{
                position: 'relative',
                width: '100%',
                minWidth: 0,
              }}
            >
              <SectionLabel>
                {t('dashboard.overview') || 'Overview'}
              </SectionLabel>

              {isLoading && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 1,
                    right: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <CircularProgress size={20} />
                </Box>
              )}

              <HoverContent>
                <StatisticsGrid
                  stats={stats}
                  isLoading={isLoading}
                />
              </HoverContent>
            </Box>
          </AnimatedSection>

          {/* Quick Actions */}
          <AnimatedSection delay={440}>
            <Box
              component="section"
              sx={{
                width: '100%',
                minWidth: 0,
              }}
            >
              <SectionLabel>
                {t('dashboard.quickActions') ||
                  'Quick Actions'}
              </SectionLabel>

              <HoverContent>
                <QuickActions />
              </HoverContent>
            </Box>
          </AnimatedSection>

          {/* Recent Reviews */}
<AnimatedSection delay={560}>
  <Box
    component="section"
    sx={{
      width: '100%',
      minWidth: 0,
      p: {
        xs: 2,
        sm: 2.5,
        md: 3,
      },
      borderRadius: 4,
      bgcolor: '#080C14',
      border: '1px solid',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 24px 55px rgba(0, 0, 0, 0.28)',
      overflow: 'hidden',

      transition:
        'transform 300ms ease, box-shadow 300ms ease, border-color 300ms ease',

      '&:hover': {
        transform: 'translateY(-5px)',
        borderColor: 'rgba(96, 165, 250, 0.35)',
        boxShadow: '0 32px 70px rgba(0, 0, 0, 0.38)',
      },

      /* Tiêu đề */
      '& .MuiTypography-root': {
        color: '#FFFFFF',
      },

      /* Khung bảng */
      '& .MuiPaper-root, & .MuiCard-root': {
        bgcolor: '#0D131F !important',
        color: '#FFFFFF !important',
        borderColor: 'rgba(255, 255, 255, 0.1) !important',
        boxShadow: 'none !important',
      },

      /* Toàn bộ bảng */
      '& .MuiTable-root': {
        bgcolor: '#0D131F',
      },

      '& .MuiTableCell-root': {
        color: '#FFFFFF !important',
        borderColor: 'rgba(255, 255, 255, 0.08) !important',
        fontSize: {
          xs: '0.86rem',
          md: '0.95rem',
        },
      },

      /* Header của bảng */
      '& .MuiTableHead-root .MuiTableCell-root': {
        bgcolor: '#121A29 !important',
        color: '#FFFFFF !important',
        fontWeight: 700,
      },

      /* Các hàng dữ liệu */
      '& .MuiTableBody-root .MuiTableRow-root': {
        bgcolor: '#0D131F',
        transition: 'background-color 200ms ease',
      },

      '& .MuiTableBody-root .MuiTableRow-root:hover': {
        bgcolor: '#172033',
      },

      /* Chữ phụ */
      '& .MuiTypography-body2, & .MuiTypography-caption': {
        color: 'rgba(255, 255, 255, 0.68) !important',
      },

      /* Icon */
      '& .MuiSvgIcon-root': {
        color: 'rgba(255, 255, 255, 0.75)',
      },

      /* Phân trang */
      '& .MuiTablePagination-root': {
        color: '#FFFFFF',
      },

      '& .MuiTablePagination-selectIcon': {
        color: '#FFFFFF',
      },

      '& .MuiIconButton-root': {
        color: 'rgba(255, 255, 255, 0.78)',
      },

      '& .MuiIconButton-root:hover': {
        bgcolor: 'rgba(255, 255, 255, 0.08)',
        color: '#FFFFFF',
      },

      '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',

        '&:hover': {
          transform: 'none',
        },
      },
    }}
  >
    <Box sx={{ mb: 2 }}>
      <Typography
        variant="h6"
        component="h2"
        sx={{
          color: '#FFFFFF',
          fontWeight: 750,
          fontFamily: dashboardDisplayFont,
          letterSpacing: '-0.015em',
          fontSize: {
            xs: '1rem',
            md: '1.12rem',
          },
          lineHeight: 1.5,
          letterSpacing: '0.01em',
        }}
      >
        {t('dashboard.recentReviews') || 'Recent Reviews'}
      </Typography>

      <Divider
        sx={{
          mt: 1,
          borderColor: 'rgba(255, 255, 255, 0.12)',
        }}
      />
    </Box>

    {error ? (
      <Box
        sx={{
          minHeight: 170,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          py: 4,
          px: 3,
          bgcolor: '#0D131F',
          border: '1px solid',
          borderColor: 'rgba(239, 68, 68, 0.35)',
          borderRadius: 3,
        }}
      >
        <ErrorIcon
          sx={{
            color: 'error.main',
            fontSize: 40,
            mb: 1,
          }}
        />

        <Typography
          variant="body1"
          sx={{
            color: 'error.light !important',
          }}
        >
          {isNetworkError
            ? t('common.apiUnavailable')
            : error}
        </Typography>
      </Box>
    ) : (
      <Box
        sx={{
          width: '100%',
          minWidth: 0,
          overflowX: 'auto',
          borderRadius: 3,
        }}
      >
        <RecentReviews
          reviews={recentReviews}
          isLoading={isLoading}
        />
      </Box>
    )}
  </Box>
</AnimatedSection>

          {/* System */}
          <AnimatedSection delay={680}>
            <Box
              component="section"
              sx={{
                width: '100%',
                minWidth: 0,
              }}
            >
              <SectionLabel>
                {t('dashboard.system') || 'System'}
              </SectionLabel>

              <Grid
                container
                spacing={2}
                alignItems="stretch"
              >
                <Grid item xs={12} md={5}>
                  <HoverContent
                    sx={{
                      height: '100%',
                    }}
                  >
                    <SystemStatus />
                  </HoverContent>
                </Grid>

                <Grid item xs={12} md={7}>
                  <HoverContent
                    sx={{
                      height: '100%',
                    }}
                  >
                    <ReviewWorkflow />
                  </HoverContent>
                </Grid>
              </Grid>
            </Box>
          </AnimatedSection>
        </Stack>
      </Box>
    </Box>
  );
};

/* Các section xuất hiện lần lượt */
const AnimatedSection = ({
  children,
  delay = 0,
}) => (
  <Box
    sx={{
      opacity: 0,

      animation: `${pageReveal} 900ms ${delay}ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,

      '@media (prefers-reduced-motion: reduce)': {
        opacity: 1,
        animation: 'none',
      },
    }}
  >
    {children}
  </Box>
);

/* Hiệu ứng hover cho card */
const HoverContent = ({
  children,
  sx = {},
}) => (
  <Box
    sx={{
      width: '100%',
      minWidth: 0,

      /* Toàn bộ chữ chính trong card */
      '& .MuiTypography-root': {
        color: (theme) =>
          `${theme.palette.mode === 'dark'
            ? '#FFFFFF'
            : '#111111'} !important`,
      },

      /* Tăng cỡ chữ trong card */
      '& .MuiTypography-h3, & .MuiTypography-h4': {
        fontSize: {
          xs: '1.65rem',
          md: '1.9rem',
        },
        fontWeight: '800 !important',
        lineHeight: 1.2,
      },

      '& .MuiTypography-h5, & .MuiTypography-h6': {
        fontSize: {
          xs: '1.08rem',
          md: '1.18rem',
        },
        fontWeight: '750 !important',
      },

      '& .MuiTypography-body1': {
        fontSize: {
          xs: '0.95rem',
          md: '1rem',
        },
        fontFamily: dashboardBodyFont,
        fontStyle: 'normal',
        letterSpacing: '-0.005em',
      },

      /* Chữ phụ trong card */
      '& .MuiTypography-body2, & .MuiTypography-caption': {
        color: (theme) =>
          `${theme.palette.mode === 'dark'
            ? 'rgba(255, 255, 255, 0.72)'
            : 'rgba(17, 17, 17, 0.66)'} !important`,
        fontSize: {
          xs: '0.86rem',
          md: '0.92rem',
        },
        fontFamily: dashboardBodyFont,
        fontStyle: 'normal',
      },

      '& .MuiInputLabel-root, & .MuiFormLabel-root, & .MuiFormControlLabel-label, & .MuiListItemText-primary, & .MuiCardHeader-title':
        {
          color: (theme) =>
            `${theme.palette.mode === 'dark' ? '#FFFFFF' : '#111111'} !important`,
        },

      '& .MuiListItemText-secondary, & .MuiCardHeader-subheader': {
        color: (theme) =>
          `${theme.palette.mode === 'dark'
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(17, 17, 17, 0.65)'} !important`,
      },

      '& .MuiInputBase-input': {
        color: (theme) =>
          `${theme.palette.mode === 'dark' ? '#FFFFFF' : '#111111'} !important`,
      },

      '& .MuiButton-root, & .MuiButton-root .MuiTypography-root': {
        color: 'inherit',
      },

      '& .MuiPaper-root, & .MuiCard-root': {
        color: 'text.primary',
        borderColor: 'divider',
        transition:
          'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease, border-color 300ms ease',

        transformOrigin: 'center',
      },

      '& .MuiPaper-root:hover, & .MuiCard-root:hover': {
        transform: 'translateY(-9px) scale(1.015)',
        boxShadow: '0 24px 48px rgba(15, 23, 42, 0.2)',
        borderColor: 'primary.main',
        zIndex: 2,
      },

      '& .MuiSvgIcon-root': {
        transition:
          'transform 280ms ease, filter 280ms ease',
      },

      '& .MuiPaper-root:hover .MuiSvgIcon-root, & .MuiCard-root:hover .MuiSvgIcon-root':
        {
          transform:
            'translateY(-3px) scale(1.12) rotate(-3deg)',

          filter:
            'drop-shadow(0 8px 8px rgba(0, 0, 0, 0.2))',
        },

      '@media (prefers-reduced-motion: reduce)': {
        '& .MuiPaper-root, & .MuiCard-root': {
          transition: 'none',
        },

        '& .MuiPaper-root:hover, & .MuiCard-root:hover': {
          transform: 'none',
        },
      },

      ...sx,
    }}
  >
    {children}
  </Box>
);

const SectionLabel = ({ children }) => (
  <Box
    sx={{
      mb: 1.5,
      overflow: 'hidden',
    }}
  >
    <Typography
      variant="h6"
      component="h2"
      sx={{
        fontWeight: 750,
        fontFamily: dashboardDisplayFont,
        letterSpacing: '-0.015em',
        fontSize: {
          xs: '1rem',
          md: '1.12rem',
        },
        lineHeight: 1.5,
        color: (theme) =>
          theme.palette.mode === 'dark'
            ? '#FFFFFF'
            : '#111111',
        letterSpacing: '0.01em',
      }}
    >
      {children}
    </Typography>

    <Divider
      sx={{
        mt: 0.75,
        borderColor: 'divider',
      }}
    />
  </Box>
);

export default DashboardPage;