import { Box, useMediaQuery } from '@mui/material';
import Header from './Header';
import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import theme from '@/theme/theme';

export default function ContainerDefault({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  console.log({
    isSmallScreen,
  });

  useEffect(() => {
    setMenuOpen(!isSmallScreen);
  }, [isSmallScreen]);

  return (
    <>
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ flexShrink: 0 }}>
          <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((prev) => !prev)} />
        </Box>

        <Box sx={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <Box
            component="nav"
            sx={{
              width: {
                md: menuOpen && !isSmallScreen ? 300 : 100,
                sm: menuOpen ? 200 : 100,
              },
            }}
          >
            <Sidebar expanded={menuOpen} setExpanded={setMenuOpen} />
          </Box>
          <Box
            component="main"
            sx={{
              p: 3,
              mt: 8,
              width: isSmallScreen
                ? '100%'
                : menuOpen && !isSmallScreen
                  ? '100%'
                  : 'calc(100% - 300px)',
              paddingBottom: '50px',
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </>
  );
}
