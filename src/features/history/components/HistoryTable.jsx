import Paper from '@mui/material/Paper';
import MuiTable from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import HistoryIcon from '@mui/icons-material/History';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HistoryTableRow from './HistoryTableRow';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

const getColumns = (t) => [
  { id: 'id', label: t('history.colId'), width: 100 },
  { id: 'name', label: t('history.colName') },
  { id: 'status', label: t('history.colStatus'), width: 110 },
  { id: 'score', label: t('history.colScore'), width: 130 },
  { id: 'uploadTime', label: t('history.colUploadDate'), width: 110 },
  { id: 'completedTime', label: t('history.colCompleted'), width: 110 },
  { id: 'actions', label: '', width: 120, align: 'right' },
];

/**
 * HistoryTable
 * Renders the review list as a full MUI table with built-in pagination.
 * Empty state shown when filteredCount === 0.
 */
const HistoryTable = ({
  reviews,
  totalCount,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onDelete,
  onView,
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const COLUMNS = getColumns(t);

  return (
    <Paper
      elevation={0}
      sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}
    >
      <TableContainer sx={{ overflowX: 'auto' }}>
        <MuiTable aria-label="Review history table" size="medium">
          <TableHead>
            <TableRow>
              {COLUMNS.map((col) => (
                <TableCell
                  key={col.id}
                  align={col.align || 'left'}
                  sx={{
                    width: col.width,
                    fontWeight: 600,
                    bgcolor: 'action.hover',
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                    py: 1.5,
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {reviews.length === 0 ? (
              <TableRow>
                <TableCell colSpan={COLUMNS.length} sx={{ border: 0, py: 8 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <HistoryIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {t('history.noReviews')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {t('history.noReviewsDesc')}
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<CloudUploadIcon />}
                      onClick={() => navigate(ROUTES.UPLOAD)}
                      sx={{ borderRadius: '10px' }}
                    >
                      {t('history.uploadFirst')}
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              reviews.map((review, index) => (
                <HistoryTableRow
                  key={review.reviewId ? `history-row-${review.reviewId}` : `history-row-${review.id ?? index}`}
                  review={review}
                  onDelete={onDelete}
                  onView={onView}
                />
              ))
            )}
          </TableBody>
        </MuiTable>
      </TableContainer>

      {totalCount > 0 && (
        <TablePagination
          component="div"
          count={totalCount}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25]}
          aria-label="Review history pagination"
        />
      )}
    </Paper>
  );
};

export default HistoryTable;
