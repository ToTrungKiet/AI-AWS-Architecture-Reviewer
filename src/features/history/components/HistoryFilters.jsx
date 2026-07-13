import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FilterListIcon from '@mui/icons-material/FilterList';
import { FILTER_STATUSES, SORT_OPTIONS } from '../constants/historyData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * HistoryFilters
 * Collapsible filter panel. Stateless — delegates to parent.
 */
const HistoryFilters = ({ filters, onFilterChange, onReset, visible }) => {
  const { t } = useLanguage();
  if (!visible) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        p: 3,
        bgcolor: 'action.hover',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <FilterListIcon fontSize="small" color="action" />
        <Typography variant="body2" fontWeight={600}>
          {t('history.filters')}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Grid container spacing={2} alignItems="center">
        {/* Status filter */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="status-filter-label">{t('history.statusFilter')}</InputLabel>
            <Select
              labelId="status-filter-label"
              label={t('history.statusFilter')}
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
            >
              {FILTER_STATUSES.map((s) => (
                <MenuItem key={s} value={s}>
                  {s === 'All' ? t('history.allStatuses') : (s.charAt(0) + (s.slice(1) || '').replace(/_/g, ' ').toLowerCase())}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Sort by */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="sort-filter-label">{t('history.sortBy')}</InputLabel>
            <Select
              labelId="sort-filter-label"
              label={t('history.sortBy')}
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.value === 'uploadTime_desc' ? (t('history.sortNewest') || 'Newest First') :
                   opt.value === 'uploadTime_asc' ? (t('history.sortOldest') || 'Oldest First') :
                   opt.value === 'score_desc' ? (t('history.sortHighest') || 'Highest Score') :
                   opt.value === 'score_asc' ? (t('history.sortLowest') || 'Lowest Score') :
                   opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Placeholder filters */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <FormControl fullWidth size="small" disabled>
            <InputLabel>{t('history.dateRange')}</InputLabel>
            <Select label={t('history.dateRange')} value="">
              <MenuItem value="">{t('history.allDates')}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* Reset button */}
        <Grid size={{ xs: 12 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            size="small"
            onClick={onReset}
            sx={{ borderRadius: '8px', textTransform: 'none' }}
          >
            {t('history.resetFilters')}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default HistoryFilters;
