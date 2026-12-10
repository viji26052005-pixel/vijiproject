import React from 'react';
import { Outlet, Link } from 'react-router-dom';

import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container
} from '@mui/material';

function BaseLayout() {

  return (

    <Box>

      {/* Navbar */}
      <AppBar position="static">

        <Toolbar>

          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            Inventory Management
          </Typography>

          <Button color="inherit" component={Link} to="/home">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/about">
            About
          </Button>

          <Button color="inherit" component={Link} to="/allproduct">
            Products
          </Button>
          <Button color="inherit" component={Link} to="/addproduct">
            AddProduct
          </Button>

          <Button color="inherit" component={Link} to="/allcustomer">
            Customers
          </Button>

          <Button color="inherit" component={Link} to="/allorder">
            Orders
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/"
          >
            Logout
          </Button>

        </Toolbar>

      </AppBar>

      {/* Page Content */}
      <Container maxWidth="xl" sx={{ mt: 3 }}>

        <Outlet />

      </Container>

    </Box>
  );
}

export default BaseLayout;