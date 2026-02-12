export const AUTH_MESSAGES = {
  name: 'Name must be at least 5 characters',
  email: 'Invalid email',
  password: 'Password must be at least 6 characters',
  confirmPassword: 'Confirm passwords do not match',
  role: 'Role is required',
  register: 'Registration successful',
  registrationFailed: 'Registration failed',
  login: 'Login successful',
  loginFailed: 'Login failed',
  noToken: 'No authentication token found',
};

export const CATEGORY_MESSAGES = {
  nameRequired: 'Category name is required',
  nameTooShort: 'Category name must be at least 3 characters',
  addFailed: 'Failed to add category',
  fetchFailed: 'Failed to fetch categories',
};

export const EXPENSE_MESSAGES = {
  amountRequired: 'Amount is required',
  amountPositive: 'Amount must be positive',
  categoryRequired: 'Category is required',
  dateRequired: 'Date is required',
  descriptionOptional: 'Description is optional',
  addSuccess: 'Expense added successfully',
  addFailed: 'Failed to add expense',
  updateSuccess: 'Expense updated successfully',
  updateFailed: 'Failed to update expense',
  deleteSuccess: 'Expense deleted successfully',
  deleteFailed: 'Failed to delete expense',
  fetchFailed: 'Failed to fetch expenses',
  deleteConfirm: 'Are you sure you want to delete this expense?',
  noExpenses: 'No expenses found',
};
