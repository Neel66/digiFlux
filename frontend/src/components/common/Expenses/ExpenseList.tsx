import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getExpenses } from '../../../services/expenseService';
import { EXPENSE_MESSAGES } from '../../../constants/messages';

interface Expense {
  _id: string;
  category: { name: string };
  amount: number;
  date: string;
  description?: string;
  userId: { name: string; email: string };
}

interface ExpenseListProps {
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => Promise<void>;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ onEdit, onDelete }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await getExpenses();
        setExpenses(response.expenses);
      } catch {
        console.error(EXPENSE_MESSAGES.fetchFailed);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  if (loading) {
    return <Box>Loading...</Box>;
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>User</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {expenses.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                {EXPENSE_MESSAGES.noExpenses}
              </TableCell>
            </TableRow>
          ) : (
            expenses.map((expense) => (
              <TableRow key={expense._id}>
                <TableCell>{expense.userId.name}</TableCell>
                <TableCell>{expense.category.name}</TableCell>
                <TableCell>${expense.amount.toFixed(2)}</TableCell>
                <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                <TableCell>{expense.description || '-'}</TableCell>
                <TableCell>
                  <IconButton onClick={() => onEdit(expense)} color="primary">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => onDelete(expense._id)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ExpenseList;
