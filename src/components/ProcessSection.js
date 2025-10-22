import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Button
} from '@mui/material';

const ProcessSection = ({ onEFileClick, selectedFile }) => {
  const handleEFileClick = () => {
    if (selectedFile) {
      onEFileClick(selectedFile);
    } else {
      alert('Please select a file from the Process Queue first.');
    }
  };

  return (
    <Paper className="section-paper process-section">
      <Typography variant="h6" className="section-title">
        Process
      </Typography>
      <Box className="process-buttons">
        <Button 
          className="process-button" 
          onClick={handleEFileClick}
          disabled={!selectedFile}
        >
          EFile
        </Button>
        <Button className="process-button">EFile with Exhibits</Button>
        <Button className="process-button">Group EFile</Button>
      </Box>
    </Paper>
  );
};

export default ProcessSection;
