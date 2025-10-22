import React, { useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem
} from '@mui/material';
import {
  KeyboardArrowDown
} from '@mui/icons-material';

const MenuBar = () => {
  const [fileMenuAnchor, setFileMenuAnchor] = useState(null);
  const [toolsMenuAnchor, setToolsMenuAnchor] = useState(null);

  const handleFileMenuClick = (event) => {
    setFileMenuAnchor(event.currentTarget);
  };

  const handleToolsMenuClick = (event) => {
    setToolsMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setFileMenuAnchor(null);
    setToolsMenuAnchor(null);
  };

  return (
    <Box className="menu-bar">
      <Button
        className="menu-button"
        onClick={handleFileMenuClick}
        endIcon={<KeyboardArrowDown />}
      >
        File
      </Button>
      <Button
        className="menu-button"
        onClick={handleToolsMenuClick}
        endIcon={<KeyboardArrowDown />}
      >
        Tools
      </Button>
      <Button className="menu-button new-case">
        New Case
      </Button>

      {/* File Menu */}
      <Menu
        anchorEl={fileMenuAnchor}
        open={Boolean(fileMenuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>New</MenuItem>
        <MenuItem onClick={handleMenuClose}>Open</MenuItem>
        <MenuItem onClick={handleMenuClose}>Save</MenuItem>
        <MenuItem onClick={handleMenuClose}>Exit</MenuItem>
      </Menu>

      {/* Tools Menu */}
      <Menu
        anchorEl={toolsMenuAnchor}
        open={Boolean(toolsMenuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
        <MenuItem onClick={handleMenuClose}>Preferences</MenuItem>
        <MenuItem onClick={handleMenuClose}>Help</MenuItem>
      </Menu>
    </Box>
  );
};

export default MenuBar;
