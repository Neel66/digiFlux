import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
  MenuItem,
} from '@mui/material';
import { EXPENSE_MESSAGES } from '../../../constants/messages';
import { getCategories } from '../../../services/adminService';
import CustomSnackbar from '../Snackbar';

interface Expense {
  _id: string;
  category: { _id: string; name: string };
  amount: number;
  date: string;
  description?: string;
  userId: { name: string; email: string };
}

interface AddEditExpensePopupProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (expenseData: { category: string; amount: number; date: string; description?: string }) => Promise<void>;
  expense: Expense | null;
  isEdit: boolean;
}

const AddEditExpensePopup: React.FC<AddEditExpensePopupProps> = ({ open, onClose, onSubmit, expense, isEdit }) => {
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  useEffect(() => {
    if (open) {
      fetchCategories();
      if (isEdit && expense) {
        setCategory(expense.category._id);
        setAmount(expense.amount.toString());
        setDate(expense.date.split('T')[0]);
        setDescription(expense.description || '');
      } else {
        resetForm();
      }
    }
  }, [open, isEdit, expense]);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data.categories);
    } catch {
      console.error('Failed to fetch categories');
    }
  };

  const resetForm = () => {
    setCategory('');
    setAmount('');
    setDate('');
    setDescription('');
  };

  const validateForm = () => {
    if (!category) {
      setSnackbarMessage(EXPENSE_MESSAGES.categoryRequired);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setSnackbarMessage(EXPENSE_MESSAGES.amountPositive);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }
    if (!date) {
      setSnackbarMessage(EXPENSE_MESSAGES.dateRequired);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSubmit({
        category,
        amount: Number(amount),
        date,
        description: description.trim() || undefined,
      });
      resetForm();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'An error occurred';
      setSnackbarMessage(message);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    setSnackbarOpen(false);
    onClose();
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Expense' : 'Add New Expense'}</DialogTitle>
      <DialogContent>
        <TextField
          select
          margin="dense"
          label="Category"
          fullWidth
          variant="outlined"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <MenuItem key={cat._id} value={cat._id}>
              {cat.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          margin="dense"
          label="Amount"
          type="number"
          fullWidth
          variant="outlined"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Date"
          type="date"
          fullWidth
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Description (Optional)"
          fullWidth
          variant="outlined"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          {loading ? (
            <>
              <CircularProgress size={20} color="inherit" style={{ marginRight: 8 }} />
              {isEdit ? 'Updating...' : 'Adding...'}
            </>
          ) : (
            isEdit ? 'Update' : 'Add'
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

export default AddEditExpensePopup;
