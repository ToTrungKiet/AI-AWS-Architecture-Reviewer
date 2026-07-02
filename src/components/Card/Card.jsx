/**
 * Card Component
 * Reusable card container with consistent border radius, shadow, and padding.
 * Based on: docs/specification/08_Component_Library.md
 */

import MuiCard from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {object} [props.sx] - Additional MUI sx styles
 * @param {boolean} [props.noPadding=false] - Removes default CardContent padding
 */
const Card = ({ children, sx = {}, noPadding = false, ...rest }) => {
  return (
    <MuiCard
      sx={{
        borderRadius: 4,
        boxShadow: '0px 1px 3px rgba(0,0,0,0.06), 0px 1px 2px rgba(0,0,0,0.04)',
        border: '1px solid',
        borderColor: 'divider',
        ...sx,
      }}
      {...rest}
    >
      {noPadding ? children : <CardContent sx={{ p: 3 }}>{children}</CardContent>}
    </MuiCard>
  );
};

export default Card;
