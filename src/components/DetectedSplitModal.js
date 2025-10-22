import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton
} from '@mui/material';
import { Close } from '@mui/icons-material';

const DetectedSplitModal = ({ open, onClose, onSelectOption, selectedFile }) => {
  const handleOptionSelect = (option) => {
    onSelectOption(option);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          border: '1px solid rgba(0,0,0,0.08)'
        }
      }}
    >
      <DialogTitle 
        sx={{ 
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          py: 2
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography 
            variant="h6" 
            component="span" 
            sx={{ 
              fontWeight: 600,
              color: '#2c3e50',
              fontSize: '1.1rem'
            }}
          >
            Detected Split
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            size="small"
            sx={{
              color: '#6c757d',
              '&:hover': {
                backgroundColor: 'rgba(0,0,0,0.04)',
                color: '#495057'
              }
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent 
        sx={{ 
          py: 3,
          px: 3
        }}
      >
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#495057',
            lineHeight: 1.6,
            fontSize: '1rem'
          }}
        >
          eFileMadeEasy has detected that this file needs to be split and efiled. 
          Please choose if New Complaint, Existing Case, or Batch Existing
        </Typography>
        
        {selectedFile && (
          <Box 
            sx={{ 
              mt: 2, 
              p: 2, 
              backgroundColor: '#f8f9fa',
              borderRadius: 2,
              border: '1px solid #e9ecef'
            }}
          >
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Selected File:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {typeof selectedFile === 'string' ? selectedFile : selectedFile.name}
            </Typography>
          </Box>
        )}
      </DialogContent>
      
      <DialogActions 
        sx={{ 
          p: 3,
          gap: 2,
          justifyContent: 'center'
        }}
      >
        <Button
          className="modal-action-button new-complaint"
          onClick={() => handleOptionSelect('New Complaint')}
          variant="outlined"
          sx={{
            minWidth: 120,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            borderColor: '#007bff',
            color: '#007bff',
            '&:hover': {
              backgroundColor: '#007bff',
              color: 'white',
              borderColor: '#007bff'
            }
          }}
        >
          New Complaint
        </Button>
        <Button
          className="modal-action-button existing-case"
          onClick={() => handleOptionSelect('Existing Case')}
          variant="outlined"
          sx={{
            minWidth: 120,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            borderColor: '#28a745',
            color: '#28a745',
            '&:hover': {
              backgroundColor: '#28a745',
              color: 'white',
              borderColor: '#28a745'
            }
          }}
        >
          Existing Case
        </Button>
        <Button
          className="modal-action-button cancel-button"
          onClick={onClose}
          variant="outlined"
          sx={{
            minWidth: 120,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            borderColor: '#6c757d',
            color: '#6c757d',
            '&:hover': {
              backgroundColor: '#6c757d',
              color: 'white',
              borderColor: '#6c757d'
            }
          }}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DetectedSplitModal;




