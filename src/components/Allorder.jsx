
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

function AllOrder() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get CSRF Token
  const getCsrfToken = () => {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];
  };

  // Fetch Orders
  const fetchOrders = async () => {

    try {

      const response = await axios.get(
        'https://viji-django-latest.onrender.com/order/api/order/',
        {
          withCredentials: true
        }
      );

      console.log('Order Data:', response.data);

      setOrders(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );

      setError('');

    } catch (error) {

      console.log('Fetch Status:', error.response?.status);
      console.log('Fetch Error:', error.response?.data);

      setError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch orders. Please login again.'
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update Order
  const handleUpdate = (id) => {

    console.log('Update Order:', id);

  };

  // Delete Order
  const handleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }

    try {

      const csrfToken = getCsrfToken();

      await axios.delete(
        `https://viji-django-latest.onrender.com/order/api/order/${id}/`,
        {
          withCredentials: true,
          headers: {
            'X-CSRFToken': csrfToken
          }
        }

      alert('Order deleted successfully');

      fetchOrders();

    } catch (error) {

      console.log('Delete Status:', error.response?.status);
      console.log('Delete Error:', error.response?.data);

      alert(
        error.response?.data?.detail ||
        'Order delete failed'
      );

    }

  };

  // Loading
  if (loading) {

    return (

      <Box textAlign="center" mt={5}>

        <CircularProgress />

        <Typography mt={2}>
          Loading Orders...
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
        All Orders Details
      </Typography>

      {error && (

        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>

      )}

      <Grid container spacing={3}>

        {orders.length > 0 ? (

          orders.map((i) => (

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
                    Order Number: {i.order_number}
                  </Typography>

                  {i.product_image ? (

                    <Box
                      component="img"
                      src={i.product_image}
                      alt="Product"
                      sx={{
                        width: '100%',
                        height: 180,
                        objectFit: 'contain',
                        mt: 2,
                        mb: 2
                      }}
                    />

                  ) : (

                    <Typography mt={2}>
                      No Image Available
                    </Typography>

                  )}

                  <Typography>
                    Customer Reference: {i.customer_reference}
                  </Typography>

                  <Typography>
                    Product Reference: {i.product_reference}
                  </Typography>

                  <Typography>
                    Order Date: {i.order_date}
                  </Typography>

                  <Typography>
                    Quantity: {i.quantity}
                  </Typography>

                  <Typography>
                    Amount: ₹{i.amount}
                  </Typography>

                  <Typography>
                    GST Amount: ₹{i.gstamount}
                  </Typography>

                  <Typography
                    fontWeight="bold"
                    mt={1}
                  >
                    Bill Amount: ₹{i.billamount}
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
                No Orders Available
              </Typography>

            </Grid>

          )

        )}

      </Grid>

    </Box>

  );

}

export default AllOrder;
