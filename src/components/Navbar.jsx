
import React, { useEffect, useState } from 'react';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Badge
} from '@mui/material';

import { Link, useNavigate } from 'react-router-dom';

import StoreIcon from '@mui/icons-material/Store';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import SmartToyIcon from '@mui/icons-material/SmartToy';

function Navbar() {

  const navigate = useNavigate();

  const role = sessionStorage.getItem('role');

  const [cartCount, setCartCount] = useState(0);

  // Update cart count
  useEffect(() => {

    const updateCartCount = () => {

      const cart = JSON.parse(
        localStorage.getItem('cart') || '[]'
      );

      setCartCount(
        cart.reduce(
          (total, item) => total + (item.quantity || 1),
          0
        )
      );

    };

    updateCartCount();

    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };

  }, []);

  // Logout
  const handleLogout = () => {

    sessionStorage.removeItem('role');
    sessionStorage.removeItem('username');

    navigate('/login');

  };

  return (

    <AppBar
      position="static"
      sx={{ backgroundColor: '#19d2c9' }}
    >

      <Toolbar>

        <StoreIcon sx={{ mr: 1, fontSize: 30 }} />

        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: 'bold' }}
        >
          {role === 'admin' ? 'My Admin Panel' : 'My Store'}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>

          {/* Home */}
          <Button
            color="inherit"
            component={Link}
            to="/allproduct"
          >
            Home
          </Button>

          {/* Products */}
          <Button
            color="inherit"
            startIcon={<InventoryIcon />}
            component={Link}
            to="/allproduct"
          >
            Products
          </Button>

          {/* Admin Menu */}
          {role === 'admin' && (
            <>

              <Button
                color="inherit"
                startIcon={<AddShoppingCartIcon />}
                component={Link}
                to="/addproduct"
              >
                Add Products
              </Button>

              <Button
                color="inherit"
                startIcon={<PeopleIcon />}
                component={Link}
                to="/allcustomer"
              >
                Customers
              </Button>

            </>
          )}

      

          {/* Cart */}
          <Button
            color="inherit"
            onClick={() => navigate('/cart')}
            startIcon={
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Cart
          </Button>

          {/* Logout */}
          <Button
            color="inherit"
            onClick={handleLogout}
          >
            Logout
          </Button>

        </Box>

      </Toolbar>

    </AppBar>

  );

}

export default Navbar;
