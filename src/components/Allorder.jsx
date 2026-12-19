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


// Django Backend URL
const API_URL = 'https://viji-django-latest.onrender.com';


function AllOrder() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);


  // =====================================
  // GET CSRF TOKEN
  // =====================================

  const getCsrfToken = async () => {

    const response = await axios.get(
      `${API_URL}/csrf/`,
      {
        withCredentials: true
      }
    );

    const csrfToken = response.data?.csrfToken;

    if (!csrfToken) {
      throw new Error('CSRF token not received');
    }

    return csrfToken;

  };


  // =====================================
  // FETCH ALL ORDERS
  // =====================================

  const fetchOrders = async () => {

    try {

      const response = await axios.get(
        `${API_URL}/order/api/order/`,
        {
          withCredentials: true
        }
      );

      console.log('Order Data:', response.data);

      setOrders(
        Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.results)
            ? response.data.results
            : []
      );

      setError('');

    } catch (error) {

      console.error(
        'Fetch Orders Error:',
        error.response?.data || error
      );

      setError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch orders'
      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================
  // LOAD ORDERS
  // =====================================

  useEffect(() => {

    fetchOrders();

  }, []);


  // =====================================
  // UPDATE ORDER
  // =====================================

  const handleUpdate = (id) => {

    console.log('Update Order:', id);

    // Add your update navigation or API logic here.

  };


  // =====================================
  // DELETE ORDER
  // =====================================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this order?'
    );

    if (!confirmDelete) {
      return;
    }

    setDeletingId(id);

    try {

      // STEP 1: Get CSRF Token
      const csrfToken = await getCsrfToken();


      // STEP 2: Delete Order
      await axios.delete(
        `${API_URL}/order/api/order/${id}/`,
        {
          withCredentials: true,

          headers: {
            'X-CSRFToken': csrfToken
          }
        }
      );


      // STEP 3: Success Message
      alert('Order deleted successfully');


      // STEP 4: Refresh Orders
      await fetchOrders();

    } catch (error) {

      console.error(
        'Delete Status:',
        error.response?.status
      );

      console.error(
        'Delete Error:',
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Order delete failed'
      );

    } finally {

      setDeletingId(null);

    }

  };


  // =====================================
  // LOADING SCREEN
  // =====================================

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


  // =====================================
  // ALL ORDERS UI
  // =====================================

  return (

    <Box p={3}>

      {/* PAGE HEADING */}

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
        textAlign="center"
      >
        All Orders Details
      </Typography>


      {/* ERROR MESSAGE */}

      {error && (

        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>

      )}


      {/* ORDERS GRID */}

      <Grid container spacing={3}>

        {orders.length > 0 ? (

          orders.map((i) => (

            <Grid
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3
              }}
              key={i.id}
            >

              <Card elevation={4}>

                <CardContent>

                  {/* ORDER NUMBER */}

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                  >
                    Order Number: {i.order_number}
                  </Typography>


                  {/* PRODUCT IMAGE */}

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


                  {/* CUSTOMER REFERENCE */}

                  <Typography>
                    Customer Reference: {i.customer_reference}
                  </Typography>


                  {/* PRODUCT REFERENCE */}

                  <Typography>
                    Product Reference: {i.product_reference}
                  </Typography>


                  {/* ORDER DATE */}

                  <Typography>
                    Order Date: {i.order_date}
                  </Typography>


                  {/* QUANTITY */}

                  <Typography>
                    Quantity: {i.quantity}
                  </Typography>


                  {/* AMOUNT */}

                  <Typography>
                    Amount: ₹{i.amount}
                  </Typography>


                  {/* GST AMOUNT */}

                  <Typography>
                    GST Amount: ₹{i.gstamount}
                  </Typography>


                  {/* BILL AMOUNT */}

                  <Typography
                    fontWeight="bold"
                    mt={1}
                  >
                    Bill Amount: ₹{i.billamount}
                  </Typography>

                </CardContent>


                {/* ACTION BUTTONS */}

                <CardActions>

                  {/* UPDATE BUTTON */}

                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => handleUpdate(i.id)}
                  >
                    Update
                  </Button>


                  {/* DELETE BUTTON */}

                  <Button
                    variant="contained"
                    color="error"
                    startIcon={
                      deletingId === i.id
                        ? <CircularProgress
                            size={18}
                            color="inherit"
                          />
                        : <DeleteIcon />
                    }
                    onClick={() => handleDelete(i.id)}
                    disabled={deletingId !== null}
                  >

                    {deletingId === i.id
                      ? 'Deleting...'
                      : 'Delete'
                    }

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