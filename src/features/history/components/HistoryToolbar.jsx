import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import RefreshIcon from '@mui/icons-material/Refresh';
import FilterListIcon from '@mui/icons-material/FilterList';
import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SearchBar from '../../../components/SearchBar/SearchBar';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * HistoryToolbar
 * Search bar + action buttons. Stateless — delegates to parent.
 */
const HistoryToolbar = ({ onSearch, onRefresh, onToggleFilters, filtersOpen, activeFilterCount }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'space-between',
      }}
    >
      {/* Left: search */}
      <SearchBar
        placeholder={t('history.searchPlaceholder')}
        onSearch={onSearch}
        sx={{ flexGrow: 1, minWidth: 220, maxWidth: 400 }}
      />

      {/* Right: action icons + CTA */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <Tooltip title={t('common.refresh')}>
          <IconButton onClick={onRefresh} size="small" aria-label="Refresh list">
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title={t('common.exportComingSoon') || "Export (coming soon)"}>
          <span>
            <IconButton size="small" disabled aria-label="Export">
              <DownloadIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        <Tooltip title={filtersOpen ? (t('history.hideFilters') || 'Hide filters') : (t('history.showFilters') || 'Show filters')}>
          <IconButton
            onClick={onToggleFilters}
            size="small"
            color={filtersOpen ? 'primary' : 'default'}
            aria-label="Toggle filters"
            aria-pressed={filtersOpen}
          >
            <Badge badgeContent={activeFilterCount || 0} color="primary">
              <FilterListIcon fontSize="small" />
            </Badge>
          </IconButton>
        </Tooltip>

        <Box sx={{ ml: 1 }}>
          <Button
            variant="contained"
            color="primary"
            size="small"
            startIcon={<CloudUploadIcon />}
            onClick={() => navigate(ROUTES.UPLOAD)}
            sx={{ borderRadius: '10px', whiteSpace: 'nowrap' }}
          >
            <Typography variant="body2" fontWeight={600} noWrap>{t('history.newReview')}</Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default HistoryToolbar;
