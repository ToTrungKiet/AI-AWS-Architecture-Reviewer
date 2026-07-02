import Box from '@mui/material/Box';

const ContentContainer = ({ children }) => {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        width: '100%',
        maxWidth: 1440,
        mx: 'auto',
        p: { xs: 2, md: 3, lg: 4 }, // Responsive padding: 16px mobile, 24px tablet, 32px desktop
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
        {children}
      </Box>
    </Box>
  );
};

export default ContentContainer;
