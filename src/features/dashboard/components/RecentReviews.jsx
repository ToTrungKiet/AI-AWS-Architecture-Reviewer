
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Table from '../../../components/Table/Table';
import StatusBadge from '../../../components/StatusBadge/StatusBadge';
import { RECENT_REVIEWS } from '../constants/dashboardData';
import { useNavigate } from 'react-router-dom';
import { ROUTES, buildProgressRoute, buildReportRoute } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';
import { formatDateTime } from '../../../utils/formatters';

const getColumns = (t) => [
  { id: 'name', label: t('history.architectureName') },
  { id: 'date', label: t('history.uploadDate') },
  { id: 'status', label: t('history.status') },
  { id: 'score', label: t('history.overallScore'), align: 'center' },
  { id: 'action', label: t('history.actions'), align: 'center' },
];

const formatDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const ScoreIndicator = ({ score }) => {
  if (score === 0) return <Typography variant="body2" color="text.disabled">—</Typography>;
  const isGood = score >= 75;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
      {isGood
        ? <TrendingUpIcon sx={{ fontSize: 16, color: 'success.main' }} />
        : <TrendingDownIcon sx={{ fontSize: 16, color: 'warning.main' }} />
      }
      <Typography
        variant="body2"
        fontWeight={600}
        color={isGood ? 'success.main' : 'warning.main'}
      >
        {score}
      </Typography>
    </Box>
  );
};

const RecentReviews = ({ reviews = [], isLoading }) => {
  const navigate = useNavigate();
  const { t, currentLanguage } = useLanguage();
  const columns = getColumns(t);

  const renderRow = (row, index) => (
    <TableRow
      key={row.reviewId ?? row.id ?? row.name ?? index}
      hover
      sx={{ '&:last-child td': { border: 0 } }}
    >
      <TableCell>
        <Box>
          <Typography variant="body2" fontWeight={600}>{row.name}</Typography>
          <Typography variant="caption" color="text.secondary">{row.id}</Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDateTime(row.date, currentLanguage)}
        </Typography>
      </TableCell>
      <TableCell>
        {String(row.status).toLowerCase() === 'uploaded' ? (
          <Chip
            label={t('status.uploaded') || 'Uploaded'}
            size="small"
            sx={{ backgroundColor: '#1d4ed8', color: '#ffffff', fontWeight: 700, borderRadius: 2 }}
          />
        ) : (
          <StatusBadge status={row.status} />
        )}
      </TableCell>
      <TableCell align="center">
        <ScoreIndicator score={row.score} />
      </TableCell>
      <TableCell align="center">
        <Tooltip title={t('common.viewReport')}>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              const reviewId = row.reviewId || row.id;
              if (row.status === 'completed' || row.status === 'COMPLETED') {
                navigate(buildReportRoute(reviewId));
              } else {
                navigate(buildProgressRoute(reviewId));
              }
            }}
            sx={{ color: 'primary.main' }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('dashboard.recentReviews')}
          </Typography>
        }
        subheader={
          <Typography variant="body2" color="text.secondary">
            {t('dashboard.recentDesc') || 'Latest completed architecture reviews'}
          </Typography>
        }
        action={
          <Button
            size="small"
            endIcon={<ChevronRightIcon />}
            onClick={() => navigate(ROUTES.HISTORY)}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            {t('dashboard.viewAll')}
          </Button>
        }
        sx={{ pb: 0 }}
      />
      <CardContent sx={{ pt: 2, px: 0, pb: '0 !important' }}>
        <Table
          columns={columns}
          rows={reviews}
          renderRow={renderRow}
          emptyTitle={isLoading ? t('common.loading') : t('history.noReviewsFound')}
          emptyDescription={isLoading ? '' : t('history.uploadFirstDiagram')}
        />
      </CardContent>
    </Card>
  );
};

export default RecentReviews;
