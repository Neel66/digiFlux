import axios from 'axios';
import { API_BASE_URL, ADMIN_ROUTES } from '../constants/routes';
import { AUTH_MESSAGES, CATEGORY_MESSAGES } from '../constants/messages';

export const addCategory = async (categoryData: { name: string }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.post(`${API_BASE_URL}${ADMIN_ROUTES.ADD_CATEGORY}`, categoryData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = CATEGORY_MESSAGES.addFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};

export const getCategories = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error(AUTH_MESSAGES.noToken);
  }

  try {
    const response = await axios.get(`${API_BASE_URL}${ADMIN_ROUTES.GET_CATEGORIES}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: unknown) {
    let errorMessage = CATEGORY_MESSAGES.fetchFailed;
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
};
