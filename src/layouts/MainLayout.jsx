import { useState } from 'react';
import Box from '@mui/material/Box';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ContentContainer from './components/ContentContainer';
import Footer from './components/Footer';

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header onMenuClick={handleDrawerToggle} />
      
      <Sidebar mobileOpen={mobileOpen} onMobileClose={handleDrawerToggle} />
      
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          width: { md: `calc(100% - var(--sidebar-width, 260px))` },
          minHeight: '100vh',
          pt: 'var(--header-height, 64px)',
        }}
      >
        <ContentContainer>
          <Box key={location.pathname} className="page-transition">
            <Outlet /> {/* This is where the nested page components will render */}
          </Box>
        </ContentContainer>
        
        <Footer />
      </Box>
    </Box>
  );
};

export default MainLayout;
