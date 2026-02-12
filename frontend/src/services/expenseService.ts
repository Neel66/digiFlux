import axios from 'axios';
import { API_BASE_URL } from '../constants/routes';
import { AUTH_MESSAGES, EXPENSE_MESSAGES } from '../constants/messages';

export const getExpenses = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/expenses`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = EXPENSE_MESSAGES.fetchFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};

export const createExpense = async (expenseData: { category: string; amount: number; date: string; description?: string }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.post(`${API_BASE_URL}/expenses`, expenseData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = EXPENSE_MESSAGES.addFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};

export const updateExpense = async (id: string, expenseData: { category: string; amount: number; date: string; description?: string }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.put(`${API_BASE_URL}/expenses/${id}`, expenseData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = EXPENSE_MESSAGES.updateFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};

export const deleteExpense = async (id: string) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.delete(`${API_BASE_URL}/expenses/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = EXPENSE_MESSAGES.deleteFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};
