import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from '@mui/material';
import { CATEGORY_MESSAGES } from '../../../constants/messages';
import { addCategory } from '../../../services/adminService';
import CustomSnackbar from '../../common/Snackbar';

interface AddCategoryProps {
  open: boolean;
  onClose: () => void;
}

const AddCategory: React.FC<AddCategoryProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  const handleSubmit = async () => {
    if (!name.trim()) {
      setSnackbarMessage(CATEGORY_MESSAGES.nameRequired);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }
    if (name.trim().length < 3) {
      setSnackbarMessage(CATEGORY_MESSAGES.nameTooShort);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    try {
      await addCategory({ name: name.trim() });
      setSnackbarMessage('Category added successfully!');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      setName('');
      onClose();
    } catch (err: unknown) {
      setSnackbarMessage(err instanceof Error ? err.message : 'Failed to add category');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setName('');
    setSnackbarOpen(false);
    onClose();
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add New Category</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Category Name"
          fullWidth
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          {loading ? (
            <>
              <CircularProgress size={20} color="inherit" style={{ marginRight: 8 }} />
              Adding...
            </>
          ) : (
            'Add'
          )}
        </Button>
      </DialogActions>
      <CustomSnackbar
        open={snackbarOpen}
        message={snackbarMessage}
        severity={snackbarSeverity}
        onClose={handleSnackbarClose}
      />
    </Dialog>
  );
};

export default AddCategory;
