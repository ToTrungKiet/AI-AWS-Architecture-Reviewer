import Grid from '@mui/material/Grid';
import StatCard from '../../../components/StatCard/StatCard';
import { STATISTICS_DATA } from '../constants/dashboardData';

// Icons for StatCards
import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import ErrorIcon from '@mui/icons-material/Error';

const iconMap = {
  total: <AssessmentIcon />,
  completed: <CheckCircleIcon />,
  processing: <AutorenewIcon />,
  failed: <ErrorIcon />,
};

import { useLanguage } from '../../../contexts/LanguageContext';

const StatisticsGrid = ({ stats, isLoading }) => {
  const { t } = useLanguage();

  const data = [
    {
      id: 'total',
      title: 'Total Reviews',
      value: stats?.total ?? 0,
      trend: '',
      color: 'primary.main',
    },
    {
      id: 'completed',
      title: 'Completed',
      value: stats?.completed ?? 0,
      trend: '',
      color: 'success.main',
    },
    {
      id: 'processing',
      title: 'Processing',
      value: stats?.processing ?? 0,
      trend: '',
      color: 'info.main',
    },
    {
      id: 'failed',
      title: 'Failed',
      value: stats?.failed ?? 0,
      trend: '',
      color: 'error.main',
    },
  ];

  return (
    <Grid container spacing={3}>
      {data.map((stat) => (
        <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={stat.id}>
          <StatCard
            title={t(`dashboard.${stat.id}Reviews`) || stat.title}
            value={isLoading ? '-' : stat.value}
            trend={stat.trend}
            color={stat.color.split('.')[0]} // 'primary.main' -> 'primary'
            icon={iconMap[stat.id]}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default StatisticsGrid;
