import { useState } from 'react';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import StatusBadge from '../../../components/StatusBadge/StatusBadge';
import ReviewScore from './ReviewScore';
import { useLanguage } from '../../../contexts/LanguageContext';
import { formatDate } from '../../../utils/formatters';


/**
 * HistoryTableRow
 * Renders a single review row with all columns and row-level actions.
 * Stateless — delegates all events to parent via props.
 */
const HistoryTableRow = ({ review, onDelete, onView }) => {
  const { t, currentLanguage } = useLanguage();
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (e) => { e.stopPropagation(); setAnchorEl(e.currentTarget); };
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <TableRow
      hover
      sx={{ '&:last-child td': { border: 0 }, cursor: 'pointer' }}
      onClick={() => onView(review)}
    >
      {/* Review ID */}
      <TableCell>
        <Typography variant="body2" fontWeight={700} color="primary.main">
          {review.id}
        </Typography>
      </TableCell>

      {/* Architecture Name */}
      <TableCell>
        <Box>
          <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: 180 }}>
            {review.architectureName}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 180 }} display="block">
            {review.fileName}
          </Typography>
        </Box>
      </TableCell>

      {/* Status */}
      <TableCell>
        <StatusBadge status={review.status} />
      </TableCell>

      {/* Score */}
      <TableCell>
        <ReviewScore score={review.score} />
      </TableCell>

      {/* Upload Date */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(review.uploadTime, currentLanguage)}
        </Typography>
      </TableCell>

      {/* Completed Date */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(review.completedTime, currentLanguage)}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right" onClick={(e) => e.stopPropagation()}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
          <Tooltip title={t('common.viewReport') || "View Report"}>
            <span>
              <IconButton
                size="small"
                onClick={() => onView(review)}
                disabled={review.status !== 'COMPLETED'}
                sx={{ color: 'primary.main' }}
                aria-label={`View report for ${review.id}`}
              >
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title={t('common.downloadPdf') || "Download PDF"}>
            <span>
              <IconButton
                size="small"
                disabled={review.status !== 'COMPLETED'}
                sx={{ color: 'text.secondary' }}
                aria-label={`Download PDF for ${review.id}`}
              >
                <DownloadIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title={t('common.moreOptions') || "More options"}>
            <IconButton
              size="small"
              onClick={handleMenuOpen}
              aria-label="More options"
              aria-haspopup="true"
              aria-expanded={menuOpen}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Menu anchorEl={anchorEl} open={menuOpen} onClose={handleMenuClose}>
            <MenuItem
              onClick={() => { handleMenuClose(); onDelete(review); }}
              sx={{ color: 'error.main', gap: 1 }}
            >
              <ListItemIcon sx={{ color: 'error.main', minWidth: 32 }}>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              {t('history.deleteReview') || 'Delete Review'}
            </MenuItem>
          </Menu>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default HistoryTableRow;
