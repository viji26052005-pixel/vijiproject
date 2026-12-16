import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

import {
  Box,
  Typography,
  Card,
  CardMedia,
  Button,
  CircularProgress,
  Alert,
  Rating
} from '@mui/material';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

function Productdetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch Single Product
  const fetchProduct = async () => {

    try {

      const response = await axios.get(
        `https://viji-django-latest.onrender.com/Inventory/api/product/${id}/`,
        {
          withCredentials: true
        }
      );

      setProduct(response.data);
      setError('');

    } catch (error) {

      console.log(error.response?.data);
      setError('Failed to fetch product details');

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);
  const handleAddToCart=()=>{
    let cart=JSON.parse(localStorage.getItem('cart'))||[];
    const existingProduct=cart.find((item)=>item.id===product.id);
    if(existingProduct){alert('product already in cart');
    }else{
        cart.push({
            ...product,
            quantity:1
        });
        localStorage.setItem('cart',JSON.stringify(cart));
        alert('product added to cart successfully');
    }

  }

  // Loading
  if (loading) {
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
        <Typography mt={2}>
          Loading Product...
        </Typography>
      </Box>
    );
  }

  // Error
  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!product) {
    return (
      <Typography textAlign="center" mt={5}>
        Product Not Found
      </Typography>
    );
  }

  return (

    <Box p={3}>

      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
      >
        Back to Products
      </Button>

      <Card
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          maxWidth: 1000,
          mx: 'auto',
          mt: 3,
          p: 3,
          gap: 3
        }}
      >

        <CardMedia
          component="img"
          image={product.image || '/murugan.webp'}
          alt={product.productname}
          sx={{
            width: { xs: '100%', md: '45%' },
            height: 350,
            objectFit: 'contain'
          }}
        />

        <Box flex="1" minWidth={250}>

          <Typography variant="h4" fontWeight="bold">
            {product.productname}
          </Typography>

          <Typography color="text.secondary" mt={2}>
            Product Code: {product.productcode}
          </Typography>

          <Rating
            value={Number(product.rating || 0)}
            precision={0.5}
            readOnly
            sx={{ mt: 2 }}
          />

          <Typography
            variant="h4"
            color="error"
            fontWeight="bold"
            mt={2}
          >
            ₹{product.price}
          </Typography>

          <Typography mt={2}>
            Description:
          </Typography>

          <Typography color="text.secondary">
            {product.description || 'No description available'}
          </Typography>

          <Typography mt={2}>
            GST: {product.gst}%
          </Typography>

          <Typography mt={1}>
            Available Stock: {product.stock ?? 'N/A'}
          </Typography>

          <Button
            variant="contained"
            fullWidth
            startIcon={<AddShoppingCartIcon />}
            sx={{ mt: 3, backgroundColor: '#19bdb5' }}
            onClick={handleAddToCart}

            //onClick={() => alert('Added to Cart')}
          >
            Add To Cart
          </Button>

        </Box>

      </Card>

    </Box>
  );
}

export default Productdetails;