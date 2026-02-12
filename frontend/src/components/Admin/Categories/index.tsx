import React, { useState } from 'react';
import { Button, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CategoryList from './CategoryList';
import AddCategory from './AddCategory';

const CategoryLayout: React.FC = () => {
  const [openAddDialog, setOpenAddDialog] = useState(false);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAddDialog(true)}
        >
          Add Category
        </Button>
      </Box>
      <CategoryList />
      <AddCategory
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
      />
    </Box>
  );
};

export default CategoryLayout;
