
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   CardMedia,
//   Button,
//   Grid,
//   CircularProgress,
//   Alert,
//   Rating,
//   Chip,
//   CardActions
// } from '@mui/material';

// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from '@mui/icons-material/Visibility';
// import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

// function AllProduct() {

//   const navigate = useNavigate();

//   // Get User Role
//   const role = sessionStorage.getItem('role');

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // CSRF Token
//   const getCsrfToken = () => {

//     return document.cookie
//       .split('; ')
//       .find(row => row.startsWith('csrftoken='))
//       ?.split('=')[1];

//   };

//   // Fetch Products
//   const fetchProducts = async () => {

//     try {

//       const response = await axios.get(
//         'https://viji-django-latest.onrender.com/Inventory/api/product/',
//         {
//           withCredentials: true
//         }
//       );

//       setProducts(
//         Array.isArray(response.data)
//           ? response.data
//           : response.data.results || []
//       );

//       setError('');

//     } catch (error) {

//       setError(
//         error.response?.data?.detail ||
//         'Failed to fetch products'
//       );

//     } finally {

//       setLoading(false);

//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Delete Product - Admin
//   const handleDelete = async (id) => {

//     if (!window.confirm('Are you sure you want to delete this product?')) {
//       return;
//     }

//     try {

//       await axios.delete(
//         `https://viji-django-latest.onrender.com/Inventory/api/product/${id}/`,
//         {
//           withCredentials: true,
//           headers: {
//             'X-CSRFToken': getCsrfToken()
//           }
//         }
//       );

//       alert('Product deleted successfully');

//       fetchProducts();

//     } catch (error) {

//       console.log(error.response?.data);
//       alert('Delete failed');

//     }
//   };

//   // Update Product - Admin
//   const handleUpdate = (id) => {

//     navigate(`/updateproduct/${id}`);

//   };

//   // View Details
//   const handleViewDetails = (id) => {

//     navigate(`/product/${id}`);

//   };

//   // Add to Cart - Customer
//   //const handleAddToCart = (product) => {

//     //alert(`${product.productname} added to cart`);

//   //};
//   const handleAddToCart = (product) => {

//     const cart = JSON.parse(
//        localStorage.getItem('cart') || '[]'
//   );

//     const existingProduct = cart.find(
//        (item) => item.id === product.id
//      );

//      if (existingProduct) {
//        existingProduct.quantity += 1;
//      } else {
//         cart.push({
//           id: product.id,
//           productname: product.productname,
//           price: product.price,
//           image: product.image,
//           quantity: 1
//           });
//      }

//      localStorage.setItem('cart', JSON.stringify(cart));

//      window.dispatchEvent(new Event('cartUpdated'));

//      alert('Product added to cart successfully!');

// };

//   if (loading) {

//     return (
//       <Box textAlign="center" mt={5}>
//         <CircularProgress />
//         <Typography mt={2}>
//           Loading Products...
//         </Typography>
//       </Box>
//     );

//   }

//   return (

//     <Box p={3} mt={2}>

//       {/* ADMIN DESIGN */}
//       {role === 'admin' ? (

//         <>

//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={4}
//             flexWrap="wrap"
//             gap={2}
//           >

//             <Box>
//               <Typography variant="h4" fontWeight="bold">
//                 Admin Product Management
//               </Typography>

//               <Typography color="text.secondary">
//                 Manage all your products here
//               </Typography>
//             </Box>

//             <Button
//               variant="contained"
//               onClick={() => navigate('/addproduct')}
//             >
//               + Add New Product
//             </Button>

//           </Box>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           <Grid container spacing={3}>

//             {products.map((i) => (

//               <Grid
//                 size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
//                 key={i.id}
//               >

//                 <Card elevation={4}>

//                   <CardMedia
//                     component="img"
//                     height="200"
//                     image={i.image || '/murugan.webp'}
//                     alt={i.productname}
//                     sx={{ objectFit: 'contain', p: 1 }}
//                   />

//                   <CardContent>

//                     <Typography variant="h6" fontWeight="bold">
//                       {i.productname}
//                     </Typography>

//                     <Typography color="text.secondary">
//                       Code: {i.productcode}
//                     </Typography>

//                     <Typography mt={1} fontWeight="bold">
//                       Price: ₹{i.price}
//                     </Typography>

//                     <Typography>
//                       GST: {i.gst}%
//                     </Typography>

//                     <Typography>
//                       Stock: {i.stock ?? 'N/A'}
//                     </Typography>

//                     <Box mt={1}>
//                       <Chip
//                         label="Admin Management"
//                         color="primary"
//                         size="small"
//                       />
//                     </Box>

//                   </CardContent>

//                   <CardActions>

//                     <Button
//                       size="small"
//                       variant="contained"
//                       startIcon={<EditIcon />}
//                       onClick={() => handleUpdate(i.id)}
//                     >
//                       Edit
//                     </Button>

//                     <Button
//                       size="small"
//                       color="error"
//                       variant="contained"
//                       startIcon={<DeleteIcon />}
//                       onClick={() => handleDelete(i.id)}
//                     >
//                       Delete
//                     </Button>

//                   </CardActions>

//                 </Card>

//               </Grid>

//             ))}

//           </Grid>

//           {products.length === 0 && !error && (
//             <Typography textAlign="center" mt={4}>
//               No Products Available
//             </Typography>
//           )}

//         </>

//       ) : (

//         /* CUSTOMER DESIGN */

//         <>

//           <Box mb={4}>

//             <Typography
//               variant="h4"
//               fontWeight="bold"
//               textAlign="center"
//             >
//               Discover Products
//             </Typography>

//             <Typography
//               textAlign="center"
//               color="text.secondary"
//               mt={1}
//             >
//               Find your favourite products at best prices
//             </Typography>

//           </Box>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           <Grid container spacing={3}>

//             {products.map((i) => (

//               <Grid
//                 size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
//                 key={i.id}
//               >

//                 <Card
//                   elevation={3}
//                   sx={{
//                     height: '100%',
//                     borderRadius: 3,
//                     cursor: 'pointer',
//                     transition: '0.3s',
//                     '&:hover': {
//                       transform: 'translateY(-5px)',
//                       boxShadow: 7
//                     }
//                   }}
//                   onClick={() => handleViewDetails(i.id)}
//                 >

//                   {/* Product Image */}
//                   <CardMedia
//                     component="img"
//                     height="230"
//                     image={i.image || '/murugan.webp'}
//                     alt={i.productname}
//                     sx={{
//                       objectFit: 'contain',
//                       p: 1
//                     }}
//                   />

//                   <CardContent>

//                     {/* Product Name */}
//                     <Typography
//                       variant="h6"
//                       fontWeight="bold"
//                       noWrap
//                     >
//                       {i.productname}
//                     </Typography>

//                     {/* Rating */}
//                     <Box
//                       display="flex"
//                       alignItems="center"
//                       gap={1}
//                       mt={1}
//                     >

//                       <Rating
//                         value={Number(i.rating || 0)}
//                         precision={0.5}
//                         readOnly
//                         size="small"
//                       />

//                       <Typography variant="body2">
//                         ({i.review_count || 0})
//                       </Typography>

//                     </Box>

//                     {/* Price */}
//                     <Box
//                       display="flex"
//                       alignItems="center"
//                       gap={1}
//                       mt={1}
//                     >

//                       <Typography
//                         variant="h5"
//                         fontWeight="bold"
//                         color="error"
//                       >
//                         ₹{i.price}
//                       </Typography>

//                       {i.mrp && (
//                         <Typography
//                           color="text.secondary"
//                           variant="body2"
//                         >
//                           <s>₹{i.mrp}</s>
//                         </Typography>
//                       )}

//                     </Box>

//                     {/* Discount */}
//                     {i.discount > 0 && (
//                       <Chip
//                         label={`${i.discount}% OFF`}
//                         color="success"
//                         size="small"
//                         sx={{ mt: 1 }}
//                       />
//                     )}

//                     <Typography
//                       color="text.secondary"
//                       variant="body2"
//                       mt={1}
//                     >
//                       Free delivery on selected products
//                     </Typography>

//                   </CardContent>

//                   {/* Customer Buttons */}
//                   <CardActions
//                     sx={{
//                       p: 2,
//                       pt: 0,
//                       display: 'flex',
//                       flexDirection: 'column',
//                       gap: 1
//                     }}
//                   >

//                     <Button
//                       fullWidth
//                       variant="outlined"
//                       startIcon={<VisibilityIcon />}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleViewDetails(i.id);
//                       }}
//                     >
//                       View Details
//                     </Button>

//                     <Button
//                       fullWidth
//                       variant="contained"
//                       startIcon={<AddShoppingCartIcon />}
//                       sx={{
//                         backgroundColor: '#19bdb5'
//                       }}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleAddToCart(i);
//                       }}
//                     >
//                       Add To Cart
//                     </Button>

//                   </CardActions>

//                 </Card>

//               </Grid>

//             ))}

//           </Grid>

//           {products.length === 0 && !error && (
//             <Typography textAlign="center" mt={4}>
//               No Products Available
//             </Typography>
//           )}

//         </>

//       )}

//     </Box>

//   );

// }

// export default AllProduct;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Grid,
  CircularProgress,
  Alert,
  Rating,
  Chip,
  CardActions
} from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

function AllProduct() {

  const navigate = useNavigate();

  const role = sessionStorage.getItem('role');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Product Image URL
  const getImageUrl = (image) => {

    if (!image) {
      return '/murugan.webp';
    }

    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }

    return `https://viji-django-latest.onrender.com${
      image.startsWith('/') ? '' : '/'
    }${image}`;

  };

  // CSRF Token
  const getCsrfToken = () => {

    return document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

  };

  // Fetch Products
  const fetchProducts = async () => {

    try {

      const response = await axios.get(
        'https://viji-django-latest.onrender.com/Inventory/api/product/',
        {
          withCredentials: true
        }
      );

      setProducts(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );

      setError('');

    } catch (error) {

      setError(
        error.response?.data?.detail ||
        'Failed to fetch products'
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete Product - Admin
  const handleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {

      await axios.delete(
        `https://viji-django-latest.onrender.com/Inventory/api/product/${id}/`,
        {
          withCredentials: true,
          headers: {
            'X-CSRFToken': getCsrfToken()
          }
        }
      );

      alert('Product deleted successfully');

      fetchProducts();

    } catch (error) {

      console.log(error.response?.data);
      alert('Delete failed');

    }
  };

  // Update Product - Admin
  const handleUpdate = (id) => {

    navigate(`/updateproduct/${id}`);

  };

  // View Details
  const handleViewDetails = (id) => {

    navigate(`/product/${id}`);

  };

  // Add to Cart - Customer
  const handleAddToCart = (product) => {

    const cart = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      existingProduct.quantity += 1;

    } else {

      cart.push({
        id: product.id,
        productname: product.productname,
        price: product.price,
        image: product.image,
        quantity: 1
      });

    }

    localStorage.setItem('cart', JSON.stringify(cart));

    window.dispatchEvent(new Event('cartUpdated'));

    alert('Product added to cart successfully!');

  };

  // Loading
  if (loading) {

    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
        <Typography mt={2}>
          Loading Products...
        </Typography>
      </Box>
    );

  }

  return (

    <Box p={3} mt={2}>

      {/* ADMIN DESIGN */}
      {role === 'admin' ? (

        <>

          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
            flexWrap="wrap"
            gap={2}
          >

            <Box>

              <Typography variant="h4" fontWeight="bold">
                Admin Product Management
              </Typography>

              <Typography color="text.secondary">
                Manage all your products here
              </Typography>

            </Box>

            <Button
              variant="contained"
              onClick={() => navigate('/addproduct')}
            >
              + Add New Product
            </Button>

          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Grid container spacing={3}>

            {products.map((i) => (

              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                key={i.id}
              >

                <Card elevation={4}>

                  <CardMedia
                    component="img"
                    height="200"
                    image={getImageUrl(i.image)}
                    alt={i.productname}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/murugan.webp';
                    }}
                    sx={{ objectFit: 'contain', p: 1 }}
                  />

                  <CardContent>

                    <Typography variant="h6" fontWeight="bold">
                      {i.productname}
                    </Typography>

                    <Typography color="text.secondary">
                      Code: {i.productcode}
                    </Typography>

                    <Typography mt={1} fontWeight="bold">
                      Price: ₹{i.price}
                    </Typography>

                    <Typography>
                      GST: {i.gst}%
                    </Typography>

                    <Typography>
                      Stock: {i.stock ?? 'N/A'}
                    </Typography>

                    <Box mt={1}>
                      <Chip
                        label="Admin Management"
                        color="primary"
                        size="small"
                      />
                    </Box>

                  </CardContent>

                  <CardActions>

                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<EditIcon />}
                      onClick={() => handleUpdate(i.id)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="small"
                      color="error"
                      variant="contained"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDelete(i.id)}
                    >
                      Delete
                    </Button>

                  </CardActions>

                </Card>

              </Grid>

            ))}

          </Grid>

          {products.length === 0 && !error && (
            <Typography textAlign="center" mt={4}>
              No Products Available
            </Typography>
          )}

        </>

      ) : (

        /* CUSTOMER DESIGN */

        <>

          <Box mb={4}>

            <Typography
              variant="h4"
              fontWeight="bold"
              textAlign="center"
            >
              Discover Products
            </Typography>

            <Typography
              textAlign="center"
              color="text.secondary"
              mt={1}
            >
              Find your favourite products at best prices
            </Typography>

          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Grid container spacing={3}>

            {products.map((i) => (

              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                key={i.id}
              >

                <Card
                  elevation={3}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    cursor: 'pointer',
                    transition: '0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: 7
                    }
                  }}
                  onClick={() => handleViewDetails(i.id)}
                >

                  {/* Product Image */}
                  <CardMedia
                    component="img"
                    height="230"
                    image={getImageUrl(i.image)}
                    alt={i.productname}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/murugan.webp';
                    }}
                    sx={{
                      objectFit: 'contain',
                      p: 1
                    }}
                  />

                  <CardContent>

                    {/* Product Name */}
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      noWrap
                    >
                      {i.productname}
                    </Typography>

                    {/* Rating */}
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      mt={1}
                    >

                      <Rating
                        value={Number(i.rating || 0)}
                        precision={0.5}
                        readOnly
                        size="small"
                      />

                      <Typography variant="body2">
                        ({i.review_count || 0})
                      </Typography>

                    </Box>

                    {/* Price */}
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      mt={1}
                    >

                      <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="error"
                      >
                        ₹{i.price}
                      </Typography>

                      {i.mrp && (
                        <Typography
                          color="text.secondary"
                          variant="body2"
                        >
                          <s>₹{i.mrp}</s>
                        </Typography>
                      )}

                    </Box>

                    {/* Discount */}
                    {i.discount > 0 && (
                      <Chip
                        label={`${i.discount}% OFF`}
                        color="success"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    )}

                    <Typography
                      color="text.secondary"
                      variant="body2"
                      mt={1}
                    >
                      Free delivery on selected products
                    </Typography>

                  </CardContent>

                  {/* Customer Buttons */}
                  <CardActions
                    sx={{
                      p: 2,
                      pt: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1
                    }}
                  >

                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(i.id);
                      }}
                    >
                      View Details
                    </Button>

                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<AddShoppingCartIcon />}
                      sx={{
                        backgroundColor: '#19bdb5'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(i);
                      }}
                    >
                      Add To Cart
                    </Button>

                  </CardActions>

                </Card>

              </Grid>

            ))}

          </Grid>

          {products.length === 0 && !error && (
            <Typography textAlign="center" mt={4}>
              No Products Available
            </Typography>
          )}

        </>

      )}

    </Box>

  );

}

export default AllProduct;
