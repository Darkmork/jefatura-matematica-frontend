import { useState } from 'react';
import { useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Chip,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Assignment as AssignmentIcon,
  Task as TaskIcon,
  Visibility as ObservationIcon,
  Assessment as AssessmentIcon,
  School as PaesIcon,
  SwapHoriz as ReplacementIcon,
  Event as CalendarIcon,
  People as MeetingIcon,
  BarChart as ReportIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
} from '@mui/icons-material';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import GlobalSearch from './GlobalSearch';

const drawerWidth = 280;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/app' },
  { text: 'Actividades', icon: <AssignmentIcon />, path: '/app/activities' },
  { text: 'Tareas', icon: <TaskIcon />, path: '/app/tasks' },
  { text: 'Observaciones', icon: <ObservationIcon />, path: '/app/observations' },
  { text: 'Evaluaciones', icon: <AssessmentIcon />, path: '/app/assessments' },
  { text: 'PAES', icon: <PaesIcon />, path: '/app/paes' },
  { text: 'Reemplazos', icon: <ReplacementIcon />, path: '/app/replacements' },
  { text: 'Calendario', icon: <CalendarIcon />, path: '/app/calendar' },
  { text: 'Reuniones', icon: <MeetingIcon />, path: '/app/meetings' },
  { text: 'Reportes', icon: <ReportIcon />, path: '/app/reports' },
];

export default function Layout() {
  const { user, logout } = useAuthStore();
  const { mode, toggleMode } = useThemeStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login');
  };

  const drawer = (
    <Box
      sx={{
        height: '100%',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F5F7FA 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            mb: 1,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
            }}
          >
            <PaesIcon sx={{ fontSize: 28, color: 'white' }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.2,
              }}
            >
              Jefatura
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: '#7F8C8D',
                fontWeight: 500,
                fontSize: '0.75rem',
              }}
            >
              Matemáticas
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(74, 144, 226, 0.1)' }} />

      <List sx={{ flex: 1, px: 2, py: 2 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(74, 144, 226, 0.12) 0%, rgba(74, 144, 226, 0.08) 100%)'
                    : 'transparent',
                  borderLeft: isActive ? '4px solid #4A90E2' : '4px solid transparent',
                  pl: isActive ? 1.5 : 2,
                  '&:hover': {
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(74, 144, 226, 0.15) 0%, rgba(74, 144, 226, 0.1) 100%)'
                      : 'rgba(74, 144, 226, 0.05)',
                    transform: 'translateX(4px)',
                  },
                  transition: 'all 0.3cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? '#4A90E2' : '#7F8C8D',
                    minWidth: 40,
                    transition: 'all 0.3s ease',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.95rem',
                    color: isActive ? '#2C3E50' : '#7F8C8D',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(74, 144, 226, 0.1)' }} />

      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.08) 0%, rgba(74, 144, 226, 0.04) 100%)',
            border: '1px solid rgba(74, 144, 226, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            mb: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 44,
              height: 44,
              background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.25)',
            }}
          >
            <PersonIcon />
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#2C3E5',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user?.email || 'Usuario'}
            </Typography>
            <Chip
              label="Admin"
              size="small"
              sx={{
                height: 20,
                fontSize: '0.7rem',
                background: 'linear-gradient(135deg, rgba(92, 184, 92, 0.15) 0%, rgba(92, 184, 92, 0.1) 100%)',
                color: '#5CB85C',
                fontWeight: 600,
                border: '1px solid rgba(92, 184, 92, 0.2)',
                mt: 0.5,
              }}
            />
          </Box>
        </Box>

        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.08) 0%, rgba(231, 76, 20, 0.04) 100%)',
            border: '1px solid rgba(231, 76, 60, 0.15)',
            '&:hover': {
              background: 'linear-gradient(135deg, rgba(231, 76, 60, 0.12) 0%, rgba(231, 76, 60, 0.08) 100%)',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 12px rgba(231, 76, 60, 0.15)',
            },
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <ListItemIcon sx={{ color: '#E74C3C', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Cerrar Sesión"
            primaryTypographyProps={{
              fontWeight: 600,
              fontSize: '0.9rem',
              color: '#E74C3C',
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 4px 20px rgba(74, 144, 226, 0.08)',
          borderBottom: '1px solid rgba(74, 144, 226, 0.12)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1, maxWidth: 600, mr: 3 }}>
            <GlobalSearch />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip
              icon={<PersonIcon sx={{ fontSize: 18 }} />}
              label={user?.email || 'Usuario'}
              sx={{
                background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.12) 0%, rgba(74, 144, 226, 0.08) 100%)',
                color: '#4A90E2',
                fontWeight: 600,
                border: '1px solid rgba(74, 144, 226, 0.2)',
                fontSize: '0.85rem',
                '& .MuiChip-icon': { color: '#4A90E2' },
              }}
            />
            <IconButton
              onClick={toggleMode}
              sx={{
                color: mode === 'dark' ? '#FDB813' : '#4A90E2',
                '&:hover': {
                  backgroundColor: mode === 'dark' ? 'rgba(253, 184, 19, 0.08)' : 'rgba(74, 144, 226, 0.08)',
                },
              }}
              title={mode === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
            >
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <IconButton onClick={handleMenuOpen}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                  fontSize: '1rem',
                  fontWeight: 700,
                }}
              >
                {user?.email?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={handleLogout}>Cerrar Sesión</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} className="no-print">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none', borderRight: '1px solid rgba(74, 144, 226, 0.12)', boxShadow: '4px 0 12px rgba(74, 144, 226, 0.05)' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: { xs: 8, sm: 8 }, minHeight: '100vh', background: 'transparent' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
