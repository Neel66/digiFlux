import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Tabs, Tab, Box } from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import CategoryLayout from '../Categories';
import ExpenseLayout from '../../common/Expenses';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px' }}>
        <h1>Admin Dashboard</h1>
        <Button
          variant="contained"
          color="error"
          startIcon={<ExitToAppIcon />}
          onClick={handleLogout}
          sx={{
            py: 1,
            px: 3,
            fontSize: '1rem',
            fontWeight: 'bold',
          }}
        >
          Logout
        </Button>
      </div>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={activeTab} onChange={handleTabChange} aria-label="admin dashboard tabs">
          <Tab label="Expenses" />
          <Tab label="Category" />
        </Tabs>
      </Box>
      <Box sx={{ p: 3 }}>
        {activeTab === 0 && <ExpenseLayout />}
        {activeTab === 1 && <CategoryLayout />}
      </Box>
    </div>
  );
};

export default AdminDashboard;
