/**
 * Table Component
 * Reusable data table with pagination, empty state, and loading state.
 * Based on: docs/specification/08_Component_Library.md
 */

import MuiTable from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import LoadingSkeleton from '../LoadingSkeleton/LoadingSkeleton';
import EmptyState from '../EmptyState/EmptyState';

/**
 * @param {object} props
 * @param {Array<{ id: string, label: string, align?: 'left'|'right'|'center' }>} props.columns
 * @param {Array<object>} props.rows
 * @param {Function} props.renderRow - (row, index) => <TableRow />
 * @param {boolean} [props.isLoading=false]
 * @param {string} [props.emptyTitle]
 * @param {string} [props.emptyDescription]
 * @param {React.ReactNode} [props.emptyAction]
 * @param {number} [props.page=0]
 * @param {number} [props.rowsPerPage=10]
 * @param {number} [props.totalCount]
 * @param {Function} [props.onPageChange]
 * @param {Function} [props.onRowsPerPageChange]
 */
const Table = ({
  columns,
  rows,
  renderRow,
  isLoading = false,
  emptyTitle = 'No data found',
  emptyDescription,
  emptyAction,
  page = 0,
  rowsPerPage = 10,
  totalCount,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const count = totalCount ?? rows?.length ?? 0;

  return (
    <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
      <TableContainer>
        <MuiTable aria-label="data table">
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell
                  key={col.id}
                  align={col.align || 'left'}
                  sx={{
                    fontWeight: 600,
                    bgcolor: 'action.hover',
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    py: 1.5,
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow key="loading-row">
                <TableCell colSpan={columns.length} sx={{ border: 0, p: 0 }}>
                  <LoadingSkeleton variant="table" count={rowsPerPage} />
                </TableCell>
              </TableRow>
            ) : rows?.length === 0 ? (
              <TableRow key="empty-row">
                <TableCell colSpan={columns.length} sx={{ border: 0 }}>
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                    action={emptyAction}
                  />
                </TableCell>
              </TableRow>
            ) : (
              rows?.map((row, index) => renderRow(row, index))
            )}
          </TableBody>
        </MuiTable>
      </TableContainer>
      {onPageChange && (
        <TablePagination
          component="div"
          count={count}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25]}
        />
      )}
    </Paper>
  );
};

export default Table;
