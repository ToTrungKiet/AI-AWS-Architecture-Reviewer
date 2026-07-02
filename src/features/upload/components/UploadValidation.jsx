import Alert from '@mui/material/Alert';

/**
 * UploadValidation
 * Renders a Material UI Alert when a validation error string is provided.
 * Stateless — dismissal is handled by parent via onClear prop.
 */
const UploadValidation = ({ error, onClear }) => {
  if (!error) return null;

  return (
    <Alert
      severity="error"
      onClose={onClear}
      role="alert"
      sx={{ borderRadius: 2 }}
    >
      {error}
    </Alert>
  );
};

export default UploadValidation;
