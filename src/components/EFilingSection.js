import React from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText
} from '@mui/material';

const EFilingSection = ({ selectedEfiling, setSelectedEfiling, efilingList }) => {
  return (
    <Paper className="section-paper efiling-section">
      <Typography variant="h6" className="section-title">
        EFiling
      </Typography>
      <List className="efiling-list">
        {efilingList.map((item, index) => (
          <ListItem
            key={index}
            className={`efiling-item ${selectedEfiling === item ? 'selected' : ''}`}
            onClick={() => setSelectedEfiling(item)}
          >
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default EFilingSection;
