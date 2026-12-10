import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Grid
} from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';

function Cart() {

  const [cart, setCart] = useState([]);

  // Get Cart Products
  useEffect(() => {

    const savedCart = JSON.parse(
      localStorage.getItem('cart')
    ) || [];

    //setCart(savedCart);
   // console.log("Cart products:",savedCart)
    console.log("saved cart:",savedCart);
    setCart(savedCart);



  }, []);

  // Remove Product
  const handleRemove = (id) => {

    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    );

  };

  return (

    <Box p={3}>

      <Typography variant="h4" fontWeight="bold" mb={3}>
        My Shopping Cart
      </Typography>

      {cart.length === 0 ? (

        <Typography>
          Your Cart is Empty
        </Typography>

      ) : (

        <Grid container spacing={3}>

          {cart.map((item) => (

            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>

              <Card>

                <CardMedia
                  component="img"
                  height="200"
                  image={item.image ||item.productimage|| '/murugan.webp'}
                  sx={{ objectFit: 'contain', p: 1 }}
                />

                <CardContent>

                  <Typography variant="h6">
                    {item.productname||item.name}
                  </Typography>

                  <Typography variant="h5" color="error">
                    ₹{item.price}
                  </Typography>

                  <Typography>
                    Quantity: {item.quantity}
                  </Typography>

                  <Button
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </Button>

                </CardContent>

              </Card>

            </Grid>

          ))}

        </Grid>

      )}

    </Box>

  );

}

export default Cart;