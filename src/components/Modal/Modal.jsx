/**
 * Modal Component
 * General-purpose modal dialog wrapper.
 * Based on: docs/specification/08_Component_Library.md
 */

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';

/**
 * @param {object} props
 * @param {boolean} props.open
 * @param {string} props.title
 * @param {React.ReactNode} props.children - Modal body content
 * @param {React.ReactNode} [props.actions] - Footer action buttons
 * @param {Function} props.onClose
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} [props.maxWidth='sm']
 * @param {boolean} [props.fullWidth=true]
 */
const Modal = ({
  open,
  title,
  children,
  actions,
  onClose,
  maxWidth = 'sm',
  fullWidth = true,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth={fullWidth}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pr: 1 }}>
        <Typography variant="h5" fontWeight={600}>
          {title}
        </Typography>
        <IconButton onClick={onClose} size="small" aria-label="Close modal">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions sx={{ px: 3, pb: 3 }}>{actions}</DialogActions>}
    </Dialog>
  );
};

export default Modal;
