import React from 'react';
import { AppBar, LogoContainer } from './styles';
import { Box, IconButton, Stack, Toolbar, Tooltip, Typography } from '@mui/material';
import Link from 'next/link';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import theme from '@/theme/theme';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { useAuth } from '@/context/AuthContext';

export interface HeaderProps {
  logo?: React.ReactNode;
  title?: string;
  menuOpen: boolean;
  onToggleMenu: (open: boolean) => void;
}

export default function Header({ menuOpen, onToggleMenu }: HeaderProps) {
  const { signOut, user } = useAuth();
  const handleMenuOpen = React.useCallback(() => {
    onToggleMenu(!menuOpen);
  }, [menuOpen, onToggleMenu]);

  const getMenuIcon = React.useCallback(
    (isExpanded: boolean) => {
      const expandMenuActionText = 'Expand';
      const collapseMenuActionText = 'Collapse';

      return (
        <Tooltip
          title={`${isExpanded ? collapseMenuActionText : expandMenuActionText} menu`}
          enterDelay={1000}
        >
          <div>
            <IconButton
              size="small"
              aria-label={`${isExpanded ? collapseMenuActionText : expandMenuActionText} navigation menu`}
              onClick={handleMenuOpen}
            >
              {isExpanded ? <MenuOpenIcon /> : <MenuIcon />}
            </IconButton>
          </div>
        </Tooltip>
      );
    },
    [handleMenuOpen]
  );

  return (
    <AppBar color="inherit" position="absolute" sx={{ displayPrint: 'none' }}>
      <Toolbar sx={{ backgroundColor: 'inherit' }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <Stack direction="row" alignItems="center">
            <Box sx={{ mr: 1 }}>{getMenuIcon(menuOpen)}</Box>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Stack direction="row" alignItems="center">
                <LogoContainer>
                  <Typography variant="h6" color={theme.palette.primary.main}>
                    LOGO
                  </Typography>
                </LogoContainer>
              </Stack>
            </Link>
          </Stack>
        </Stack>
        <Stack direction="row" alignItems="center">
          <Typography
            sx={{
              fontSize: '14px',
              minWidth: '100px',
            }}
          >
            {user?.email}
          </Typography>
          <Tooltip title="Logout">
            <IconButton onClick={signOut}>
              <ExitToAppIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
