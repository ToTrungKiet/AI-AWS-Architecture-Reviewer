import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TimelineStep from './TimelineStep';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * WorkflowTimeline
 * Renders the full 11-step AWS pipeline as a vertical timeline.
 * Stateless — receives steps and stepStatuses arrays as props.
 * Step titles and descriptions are resolved via translation keys.
 */
const WorkflowTimeline = ({ steps, stepStatuses }) => {
  const { t } = useLanguage();

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('progress.workflowTimeline')}
          </Typography>
        }
        subheader={
          <Typography variant="body2" color="text.secondary">
            {t('progress.pipelineSubtitle')}
          </Typography>
        }
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ pt: 2 }}>
        <Box role="list" aria-label="AWS review workflow steps">
          {steps.map((step, index) => {
            // Resolve translated title and description from i18n keys
            const translatedTitle = t(step.titleKey) || step.title;
            const translatedDesc = t(step.descKey) || step.description;

            return (
              <Box key={step.id} role="listitem">
                <TimelineStep
                  step={{ ...step, title: translatedTitle, description: translatedDesc }}
                  status={stepStatuses[index]}
                  isLast={index === steps.length - 1}
                  index={index + 1}
                />
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
};

export default WorkflowTimeline;
