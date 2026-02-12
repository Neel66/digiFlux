import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

interface Expense {
  id: number;
  name: string;
  amount: number;
  category: string;
}

const sampleExpenses: Expense[] = [
  { id: 1, name: 'Lunch', amount: 15.50, category: 'Food' },
  { id: 2, name: 'Bus Ticket', amount: 2.75, category: 'Transport' },
  { id: 3, name: 'Movie', amount: 12.00, category: 'Entertainment' },
];

const ExpenseList: React.FC = () => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Category</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sampleExpenses.map((expense) => (
            <TableRow key={expense.id}>
              <TableCell>{expense.id}</TableCell>
              <TableCell>{expense.name}</TableCell>
              <TableCell>${expense.amount.toFixed(2)}</TableCell>
              <TableCell>{expense.category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ExpenseList;
