import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button
} from '@mui/material';
import {
  Minimize,
  Maximize,
  Close,
  ArrowForward,
  Home
} from '@mui/icons-material';

const TopBar = ({ user, onSignOut }) => {
  return (
    <AppBar position="static" className="top-bar">
      <Toolbar className="top-toolbar">
        <Box className="app-title">
          <ArrowForward className="app-icon" />
          <Typography variant="h6" component="div" className="title-text">
            eFileMadeEasy
          </Typography>
        </Box>
        <Box className="window-controls">
          {user && (
            <Typography variant="body2" className="user-text">
              Welcome, {user.name}
            </Typography>
          )}
          <Typography variant="body2" className="version-text">FL 2.0.2.5</Typography>
          <Typography variant="body2" className="support-text">Support</Typography>
          {user && (
            <Button 
              size="small" 
              className="signout-button"
              onClick={onSignOut}
            >
              Sign Out
            </Button>
          )}
          <IconButton size="small" className="window-btn">
            <Minimize />
          </IconButton>
          <IconButton size="small" className="window-btn">
            <Maximize />
          </IconButton>
          <IconButton size="small" className="window-btn">
            <Close />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
