import Box from '@mui/material/Box';

const ContentContainer = ({ children }) => {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        width: '100%',
        maxWidth: 1280,
        mx: 'auto',
        p: { xs: 2, md: 3, lg: 3 }, // Responsive padding: 16px mobile, 24px tablet, 24px desktop
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: { xs: 2, md: 2.5 },
      }}
    >
      <Box sx={{ maxWidth: 1080, width: '100%', mx: 'auto' }}>
        {children}
      </Box>
    </Box>
  );
};

export default ContentContainer;
