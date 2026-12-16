
import React, { useState } from 'react';
import axios from 'axios';

import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Avatar,
  CircularProgress,
  Alert,
  MenuItem
} from '@mui/material';

import {
  LockOutlined,
  Visibility,
  VisibilityOff,
  Person,
  AdminPanelSettings
} from '@mui/icons-material';

import './Login.css';

import { useNavigate, Link } from 'react-router-dom';

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get CSRF Token
  const getCsrfToken = () => {

    return document.cookie
      .split('; ')
      .find(row => row.startsWith('csrftoken='))
      ?.split('=')[1];

  };

  // Login API
  const handleLogin = async (e) => {

    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      // Get CSRF Cookie
      await axios.get(
        'https://viji-django-latest.onrender.com/csrf/',
        {
          withCredentials: true
        }
      );

      // Read CSRF Token
      const csrfToken = getCsrfToken();

      // Login API
      const response = await axios.post(
        'https://viji-django-latest.onrender.com/login/',
        {
          username: username,
          password: password,
          role: role
        },
        {
          withCredentials: true,
          headers: {
            'X-CSRFToken': csrfToken
          }
        }
      );

      console.log('Login Response:', response.data);

      // Save User Details
      sessionStorage.setItem(
        'role',
        response.data.role
      );

      sessionStorage.setItem(
        'username',
        response.data.username
      );

      // Admin Login
      if (response.data.role === 'admin') {

        alert('Admin Login Successfully!');

        navigate('/admindashboard');

      }

      // Customer Login
      else if (response.data.role === 'customer') {

        alert('Customer Login Successfully!');

        navigate('/allproduct');

      }

      else {

        sessionStorage.removeItem('role');
        sessionStorage.removeItem('username');

        setError('Invalid user role');

      }

    } catch (error) {

      console.log('Login Error:', error.response?.data);

      setError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        'Invalid Username or Password'
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box className="login-container">

      <Paper elevation={6} className="login-card">

        {/* Avatar */}
        <Avatar className="login-avatar">
          <LockOutlined />
        </Avatar>

        {/* Heading */}
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          mb={1}
        >
          Welcome Back
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={3}
        >
          Please login to your account
        </Typography>

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleLogin}>

          {/* Username */}
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person color="action" />
                </InputAdornment>
              )
            }}
          />

          {/* Role Selection */}
          <TextField
            select
            fullWidth
            label="Select Role"
            margin="normal"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AdminPanelSettings color="action" />
                </InputAdornment>
              )
            }}
          >

            <MenuItem value="customer">
              Customer
            </MenuItem>

            <MenuItem value="admin">
              Admin
            </MenuItem>

          </TextField>

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            InputProps={{

              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlined color="action" />
                </InputAdornment>
              ),

              endAdornment: (
                <InputAdornment position="end">

                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    type="button"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>

                </InputAdornment>
              )

            }}
          />

          {/* Remember Me */}
          <Box className="login-options">

            <FormControlLabel
              control={
                <Checkbox
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
              }
              label="Remember Me"
            />

            <Button
              size="small"
              component={Link}
              to="/forgotpassword"
            >
              Forgot Password?
            </Button>

          </Box>

          {/* Login Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            className="login-button"
            disabled={loading}
          >

            {loading ? (
              <CircularProgress size={25} color="inherit" />
            ) : (
              'LOGIN'
            )}

          </Button>

          {/* Signup Link */}
          <Typography textAlign="center" mt={3}>

            Don't have an account?{' '}

            <Button
              component={Link}
              to="/signup"
              color="primary"
              sx={{ fontWeight: 'bold' }}
            >
              Sign Up
            </Button>

          </Typography>

        </Box>

      </Paper>

    </Box>

  );

}

export default Login;
