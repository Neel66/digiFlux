import React, { useState } from 'react';
import { Button, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ExpenseList from './ExpenseList';
import AddEditExpensePopup from './AddEditExpensePopup';
import CustomSnackbar from '../Snackbar';
import { createExpense, updateExpense, deleteExpense } from '../../../services/expenseService';
import { EXPENSE_MESSAGES } from '../../../constants/messages';

interface Expense {
  _id: string;
  category: { name: string };
  amount: number;
  date: string;
  description?: string;
  userId: { name: string; email: string };
}

const ExpenseLayout: React.FC = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAddClick = () => {
    setEditingExpense(null);
    setPopupOpen(true);
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setPopupOpen(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (window.confirm(EXPENSE_MESSAGES.deleteConfirm)) {
      try {
        await deleteExpense(id);
        setSnackbar({ open: true, message: EXPENSE_MESSAGES.deleteSuccess, severity: 'success' });
        setRefreshKey(prev => prev + 1);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : EXPENSE_MESSAGES.deleteFailed;
        setSnackbar({ open: true, message, severity: 'error' });
      }
    }
  };

  const handlePopupSubmit = async (expenseData: { category: string; amount: number; date: string; description?: string }) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense._id, expenseData);
        setSnackbar({ open: true, message: EXPENSE_MESSAGES.updateSuccess, severity: 'success' });
      } else {
        await createExpense(expenseData);
        setSnackbar({ open: true, message: EXPENSE_MESSAGES.addSuccess, severity: 'success' });
      }
      setPopupOpen(false);
      setRefreshKey(prev => prev + 1);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : EXPENSE_MESSAGES.addFailed;
      setSnackbar({ open: true, message, severity: 'error' });
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddClick}
        >
          Create Expense
        </Button>
      </Box>
      <ExpenseList
        key={refreshKey}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />
      <AddEditExpensePopup
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        onSubmit={handlePopupSubmit}
        expense={editingExpense}
        isEdit={!!editingExpense}
      />
      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleSnackbarClose}
      />
    </Box>
  );
};

export default ExpenseLayout;
