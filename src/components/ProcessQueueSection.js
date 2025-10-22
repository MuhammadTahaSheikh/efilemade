import React from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Box
} from '@mui/material';
import {
  AttachFile,
  InsertDriveFile,
  Image,
  Description
} from '@mui/icons-material';

const ProcessQueueSection = ({ selectedFile, setSelectedFile, processQueue }) => {
  const getFileIcon = (file) => {
    if (typeof file === 'string') {
      return <AttachFile color="primary" />;
    }
    
    if (file.type === 'application/pdf') return <AttachFile color="error" />;
    if (file.type.includes('word') || file.type.includes('document')) return <Description color="primary" />;
    if (file.type.includes('image')) return <Image color="secondary" />;
    return <InsertDriveFile color="action" />;
  };

  const getFileDisplayName = (file) => {
    return typeof file === 'string' ? file : file.name;
  };

  const getFileSize = (file) => {
    if (typeof file === 'string') return '';
    return formatFileSize(file.size);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <Paper className="section-paper process-queue-section">
      <Typography variant="h6" className="section-title">
        Process Queue ({processQueue.length})
      </Typography>
      <List className="queue-list">
        {processQueue.length === 0 ? (
          <ListItem>
            <ListItemText 
              primary="No files in queue"
              secondary="Click 'Add File' to add documents to the process queue"
              sx={{ textAlign: 'center', color: 'text.secondary' }}
            />
          </ListItem>
        ) : (
          processQueue.map((item, index) => (
            <ListItem
              key={index}
              className={`queue-item ${selectedFile === item ? 'selected' : ''}`}
              onClick={() => setSelectedFile(item)}
              sx={{
                borderRadius: 2,
                mb: 1,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  transform: 'translateX(4px)'
                }
              }}
            >
              <ListItemIcon>
                {getFileIcon(item)}
              </ListItemIcon>
              <ListItemText 
                primary={getFileDisplayName(item)}
                secondary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    {getFileSize(item) && (
                      <Chip 
                        label={getFileSize(item)} 
                        size="small" 
                        variant="outlined"
                        sx={{ fontSize: '0.7rem', height: 20 }}
                      />
                    )}
                    {typeof item === 'object' && item.type && (
                      <Chip 
                        label={item.type.split('/')[1].toUpperCase()} 
                        size="small" 
                        color="primary"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem', height: 20 }}
                      />
                    )}
                  </Box>
                }
              />
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
};

export default ProcessQueueSection;
