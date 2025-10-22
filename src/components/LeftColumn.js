import React from 'react';
import { Box } from '@mui/material';
import EFilingSection from './EFilingSection';
import ProcessSection from './ProcessSection';

const LeftColumn = ({ selectedEfiling, setSelectedEfiling, efilingList, onEFileClick, selectedFile }) => {
  return (
    <Box className="left-column">
      <EFilingSection 
        selectedEfiling={selectedEfiling}
        setSelectedEfiling={setSelectedEfiling}
        efilingList={efilingList}
      />
      <ProcessSection 
        onEFileClick={onEFileClick}
        selectedFile={selectedFile}
      />
    </Box>
  );
};

export default LeftColumn;
