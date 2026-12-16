
import React, { useEffect, useState } from 'react';
import axios from 'axios';

import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  CircularProgress,
  Alert,
  CardActions
} from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function AllCustomer() {

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // CSRF Token
  const getCsrfToken = () => {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];
  };

  // Fetch Customers
  const fetchCustomers = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        'https://viji-django-latest.onrender.com/order/api/customer/',
        {
          withCredentials: true
        }
      );

      console.log('Customer Data:', response.data);

      setCustomers(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );

      setError('');

    } catch (error) {

      console.log('Status:', error.response?.status);
      console.log('Error:', error.response?.data);

      setError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch customers'
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Update Customer
  const handleUpdate = (id) => {

    console.log('Update Customer ID:', id);

  };

  // Delete Customer
  const handleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    try {

      const csrfToken = getCsrfToken();

      await axios.delete(
        `https://viji-django-latest.onrender.com/order/api/customer/${id}/`,
        {
          withCredentials: true,
          headers: {
            'X-CSRFToken': csrfToken
          }
        }
      );

      alert('Customer deleted successfully');

      fetchCustomers();

    } catch (error) {

      console.log('Delete Status:', error.response?.status);
      console.log('Delete Error:', error.response?.data);

      alert(
        error.response?.data?.detail ||
        'Customer delete failed'
      );

    }

  };

  // Loading
  if (loading) {

    return (

      <Box textAlign="center" mt={5}>

        <CircularProgress />

        <Typography mt={2}>
          Loading Customers...
        </Typography>

      </Box>

    );

  }

  return (

    <Box p={3}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
        textAlign="center"
      >
        All Customer Details
      </Typography>

      {error && (

        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>

      )}

      <Grid container spacing={3}>

        {customers.length > 0 ? (

          customers.map((i) => (

            <Grid
              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              key={i.id}
            >

              <Card elevation={4}>

                <CardContent>

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                  >
                    {i.customer_name}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    mt={2}
                  >
                    Order Year: {i.orderyear}
                  </Typography>

                </CardContent>

                <CardActions>

                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => handleUpdate(i.id)}
                  >
                    Update
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDelete(i.id)}
                  >
                    Delete
                  </Button>

                </CardActions>

              </Card>

            </Grid>

          ))

        ) : (

          !error && (

            <Grid size={12}>

              <Typography textAlign="center">
                No Customers Available
              </Typography>

            </Grid>

          )

        )}

      </Grid>

    </Box>

  );

}

export default AllCustomer;
