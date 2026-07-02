import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';

import { useLanguage } from '../../../contexts/LanguageContext';

const getWorkflowSteps = (t) => [
  {
    label: t('progress.stepUploadCompleted') || 'Upload Diagram',
    description: t('workflow.uploadDesc') || 'User uploads an AWS architecture diagram (PNG, JPG, or PDF).',
  },
  {
    label: t('progress.stepExtraction') || 'Extract Services',
    description: t('workflow.extractDesc') || 'AI extracts all AWS services and connections from the diagram.',
  },
  {
    label: t('progress.stepBedrock') || 'Analyze Architecture',
    description: t('workflow.analyzeDesc') || 'Review against AWS Well-Architected Framework pillars.',
  },
  {
    label: t('progress.stepPdfGen') || 'Generate Report',
    description: t('workflow.reportDesc') || 'A detailed report with scores and recommendations is generated.',
  },
  {
    label: t('common.completed') || 'Review Completed',
    description: t('workflow.completedDesc') || 'Report is available for download and sharing.',
  },
];

const ReviewWorkflow = () => {
  const { t } = useLanguage();
  const steps = getWorkflowSteps(t);

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        height: '100%',
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('dashboard.reviewWorkflow') || 'AWS Review Workflow'}
          </Typography>
        }
        subheader={
          <Typography variant="body2" color="text.secondary">
            {t('dashboard.workflowSubtitle') || 'How the AI architecture review works'}
          </Typography>
        }
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Stepper activeStep={-1} orientation="vertical">
          {steps.map((step, index) => (
            <Step key={step.label} expanded>
              <StepLabel
                slotProps={{
                  stepIcon: {
                    sx: {
                      '&.MuiStepIcon-root': {
                        color: 'primary.main',
                        opacity: 0.7 + index * 0.06,
                      },
                    },
                  },
                }}
              >
                <Typography variant="body2" fontWeight={600}>
                  {step.label}
                </Typography>
              </StepLabel>
              <StepContent>
                <Typography variant="caption" color="text.secondary">
                  {step.description}
                </Typography>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </CardContent>
    </Card>
  );
};

export default ReviewWorkflow;
