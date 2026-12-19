
import React, { useState } from 'react';
import axios from 'axios';

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress
} from '@mui/material';

import {
  Person,
  LockOutlined,
  Visibility,
  VisibilityOff,
  Email
} from '@mui/icons-material';

import './Signup.css';

function Signup() {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Signup API
  const handleSignup = async (e) => {

    e.preventDefault();

    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Password and Confirm Password do not match');
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        'https://viji-django-latest.onrender.com/register/',
        {
          username: username,
          password: password
        }
      );

      setSuccess('Registration successful!');

      console.log(response.data);

      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

    } catch (error) {

      console.log(error.response?.data);

      setError(
        error.response?.data?.message ||
        'Signup failed. Please try again.'
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <Box className="signup-container">

      <Paper elevation={6} className="signup-card">

        <Avatar className="signup-avatar">
          <Person />
        </Avatar>

        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          mb={1}
        >
          Create Account
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={3}
        >
          Register your new account
        </Typography>

        {/* Success Message */}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSignup}>

          {/* Username */}
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person />
                </InputAdornment>
              )
            }}
          />

          {/* Email */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email />
                </InputAdornment>
              )
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlined />
                </InputAdornment>
              ),

              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          {/* Confirm Password */}
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
          />

          {/* Signup Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            className="signup-button"
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={25} color="inherit" />
            ) : (
              'SIGN UP'
            )}
          </Button>

          {/* Login Link */}
          <Typography textAlign="center" mt={3}>
            Already have an account?{' '}
            <Button
              color="primary"
              onClick={() => window.location.href = '/'}
            >
              Login
            </Button>
          </Typography>

        </Box>

      </Paper>

    </Box>
  );
}

export default Signup;
