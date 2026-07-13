import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

/**
 * PillarCard
 * Reusable simple card for an AWS Well-Architected Pillar.
 */
const PillarCard = ({ pillar }) => {
  if (!pillar) return null;

  const name = pillar.pillar || pillar.name || 'Unnamed Pillar';
  const score = pillar.score ?? 'N/A';

  return (
    <Card 
      sx={{ 
        mb: 2, 
        borderRadius: 3, 
        border: '1px solid', 
        borderColor: 'divider', 
        boxShadow: 'none',
        bgcolor: 'background.paper',
        '&:hover': {
          bgcolor: 'action.hover'
        }
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          '&:last-child': { pb: 2, pt: 2 } // override default padding
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          {name}
        </Typography>

        <Chip
          label={`${score} Score`}
          size="small"
          color={score >= 80 ? "success" : score >= 50 ? "warning" : score !== 'N/A' ? "error" : "default"}
          variant="filled"
          sx={{ fontWeight: 700 }}
        />
      </CardContent>
    </Card>
  );
};

export default PillarCard;

