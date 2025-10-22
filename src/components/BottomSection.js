import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button
} from '@mui/material';
import {
  Add,
  Remove,
  Visibility,
  ExitToApp,
  Login
} from '@mui/icons-material';
import FileSelector from './FileSelector';

const BottomSection = ({ onFilesAdded, processQueue }) => {
  const [fileSelectorOpen, setFileSelectorOpen] = useState(false);

  const handleAddFileClick = () => {
    setFileSelectorOpen(true);
  };

  const handleFilesSelected = (files) => {
    onFilesAdded(files);
  };

  const handleRemoveFile = () => {
    // This will be handled by the parent component
    console.log('Remove file clicked');
  };

  const handleViewFile = () => {
    // This will be handled by the parent component
    console.log('View file clicked');
  };

  return (
    <>
      <Box className="bottom-section">
        <Box className="efile-options">
          <Typography variant="h6" className="section-title">
            EFile Options
          </Typography>
          <Box className="option-buttons">
            <Button 
              className="option-button add-file" 
              startIcon={<Add />}
              onClick={handleAddFileClick}
            >
              Add File
            </Button>
            <Button 
              className="option-button" 
              startIcon={<Remove />}
              onClick={handleRemoveFile}
            >
              Remove File
            </Button>
            <Button 
              className="option-button" 
              startIcon={<Visibility />}
              onClick={handleViewFile}
            >
              View File
            </Button>
          </Box>
        </Box>
        
        <Box className="program-controls">
          <Button className="control-button" startIcon={<Login />}>
            E-Portal Login
          </Button>
          <Button className="control-button" startIcon={<ExitToApp />}>
            Exit Program
          </Button>
        </Box>
      </Box>

      <FileSelector
        open={fileSelectorOpen}
        onClose={() => setFileSelectorOpen(false)}
        onFilesSelected={handleFilesSelected}
        existingFiles={processQueue}
      />
    </>
  );
};

export default BottomSection;
