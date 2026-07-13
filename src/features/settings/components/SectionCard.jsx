import { isValidElement } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

/**
 * SectionCard
 * Reusable wrapper for Settings sections to maintain consistent styling.
 */
const SectionCard = ({ title, icon, description, children, action }) => {
  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            {icon && <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>}
            {isValidElement(title) ? title : (
            <Typography variant="h6" fontWeight={700}>
              {title}
            </Typography>
          )}
          </Box>
          {action && <Box>{action}</Box>}
        </Box>
        
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {description}
          </Typography>
        )}
        
        <Divider sx={{ mb: 2 }} />
        
        <Box>
          {children}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SectionCard;
