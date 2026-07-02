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
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {icon && <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>}
            <Typography variant="h6" fontWeight={700}>{title}</Typography>
          </Box>
          {action && <Box>{action}</Box>}
        </Box>
        
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        )}
        
        <Divider sx={{ mb: 3 }} />
        
        <Box>
          {children}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SectionCard;
