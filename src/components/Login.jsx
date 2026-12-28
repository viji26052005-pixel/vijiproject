// import React, { useState } from 'react';
// import axios from 'axios';

// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   InputAdornment,
//   IconButton,
//   FormControlLabel,
//   Checkbox,
//   Avatar,
//   CircularProgress,
//   Alert,
//   MenuItem
// } from '@mui/material';

// import {
//   LockOutlined,
//   Visibility,
//   VisibilityOff,
//   Person,
//   AdminPanelSettings
// } from '@mui/icons-material';

// import './Login.css';

// import { useNavigate, Link } from 'react-router-dom';


// // Backend URL
// const API_URL = 'https://viji-django-latest.onrender.com';


// // Axios Instance
// const api = axios.create({
//   baseURL: API_URL,
//   withCredentials: true,
//   headers: {
//     'Content-Type': 'application/json'
//   }
// });


// function Login() {

//   const navigate = useNavigate();

//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('customer');

//   const [showPassword, setShowPassword] = useState(false);
//   const [remember, setRemember] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');


//   // =====================================
//   // GET CSRF TOKEN
//   // =====================================

//   const getCsrfToken = async () => {

//     try {

//       const response = await api.get('/csrf/');

//       const csrfToken = response.data?.csrfToken;

//       if (!csrfToken) {
//         throw new Error('CSRF token not received');
//       }

//       return csrfToken;

//     } catch (error) {

//       console.error('CSRF Request Failed:', error);

//       throw error;

//     }

//   };


//   // =====================================
//   // LOGIN FUNCTION
//   // =====================================

//   const handleLogin = async (e) => {

//     e.preventDefault();

//     if (!username.trim() || !password || !role) {
//       setError('Please fill all fields');
//       return;
//     }

//     setError('');
//     setLoading(true);

//     try {

//       // STEP 1: Get CSRF Token
//       const csrfToken = await getCsrfToken();


//       // STEP 2: Send Login Request
//       const response = await api.post(
//         '/login/',
//         {
//           username: username.trim(),
//           password: password,
//           role: role
//         },
//         {
//           headers: {
//             'X-CSRFToken': csrfToken
//           }
//         }
//       );


//       // STEP 3: Check Response
//       if (response.status === 200) {

//         const userRole = response.data.role;
//         const loggedUsername = response.data.username;

//         // Save User Information
//         sessionStorage.setItem('role', userRole);
//         sessionStorage.setItem('username', loggedUsername);


//         // STEP 4: Admin Login
//         if (userRole === 'admin') {

//           alert('Admin Login Successfully!');

//           navigate('/admindashboard', {
//             replace: true
//           });

//         }

//         // STEP 5: Customer Login
//         else if (userRole === 'customer') {

//           alert('Customer Login Successfully!');

//           navigate('/allproduct', {
//             replace: true
//           });

//         }

//         else {

//           sessionStorage.removeItem('role');
//           sessionStorage.removeItem('username');

//           setError('Invalid user role');

//         }

//       }

//     } catch (error) {

//       console.error('Login Failed:', error.response?.data || error);

//       const errorMessage =
//         error.response?.data?.detail ||
//         error.response?.data?.message ||
//         error.message ||
//         'Login failed. Please try again.';

//       setError(errorMessage);

//     } finally {

//       setLoading(false);

//     }

//   };


//   // =====================================
//   // LOGIN PAGE UI
//   // =====================================

//   return (

//     <Box className="login-container">

//       <Paper elevation={6} className="login-card">

//         {/* Avatar */}
//         <Avatar className="login-avatar">
//           <LockOutlined />
//         </Avatar>


//         {/* Heading */}
//         <Typography
//           variant="h4"
//           fontWeight="bold"
//           textAlign="center"
//           mb={1}
//         >
//           Welcome Back
//         </Typography>


//         <Typography
//           textAlign="center"
//           color="text.secondary"
//           mb={3}
//         >
//           Please login to your account
//         </Typography>


//         {/* Error Message */}
//         {error && (

//           <Alert severity="error" sx={{ mb: 2 }}>
//             {error}
//           </Alert>

//         )}


//         <Box component="form" onSubmit={handleLogin}>

//           {/* USERNAME */}
//           <TextField
//             fullWidth
//             label="Username"
//             margin="normal"
//             required
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             placeholder="Enter your username"
//             autoComplete="username"
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Person color="action" />
//                 </InputAdornment>
//               )
//             }}
//           />


//           {/* ROLE SELECTION */}
//           <TextField
//             select
//             fullWidth
//             label="Select Role"
//             margin="normal"
//             required
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <AdminPanelSettings color="action" />
//                 </InputAdornment>
//               )
//             }}
//           >

//             <MenuItem value="customer">
//               Customer
//             </MenuItem>

//             <MenuItem value="admin">
//               Admin
//             </MenuItem>

//           </TextField>


//           {/* PASSWORD */}
//           <TextField
//             fullWidth
//             label="Password"
//             type={showPassword ? 'text' : 'password'}
//             margin="normal"
//             required
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             autoComplete="current-password"
//             InputProps={{

//               startAdornment: (
//                 <InputAdornment position="start">
//                   <LockOutlined color="action" />
//                 </InputAdornment>
//               ),

//               endAdornment: (
//                 <InputAdornment position="end">

//                   <IconButton
//                     onClick={() => setShowPassword(!showPassword)}
//                     edge="end"
//                     type="button"
//                     aria-label={
//                       showPassword
//                         ? 'Hide password'
//                         : 'Show password'
//                     }
//                   >

//                     {showPassword
//                       ? <VisibilityOff />
//                       : <Visibility />
//                     }

//                   </IconButton>

//                 </InputAdornment>
//               )

//             }}
//           />


//           {/* REMEMBER ME */}
//           <Box className="login-options">

//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={remember}
//                   onChange={(e) => setRemember(e.target.checked)}
//                 />
//               }
//               label="Remember Me"
//             />

//             <Button
//               size="small"
//               component={Link}
//               to="/forgotpassword"
//             >
//               Forgot Password?
//             </Button>

//           </Box>


//           {/* LOGIN BUTTON */}
//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             size="large"
//             className="login-button"
//             disabled={loading}
//           >

//             {loading ? (

//               <CircularProgress
//                 size={25}
//                 color="inherit"
//               />

//             ) : (

//               'LOGIN'

//             )}

//           </Button>


//           {/* SIGNUP LINK */}
//           <Typography textAlign="center" mt={3}>

//             Don't have an account?{' '}

//             <Button
//               component={Link}
//               to="/signup"
//               color="primary"
//               sx={{ fontWeight: 'bold' }}
//             >
//               Sign Up
//             </Button>

//           </Typography>

//         </Box>

//       </Paper>

//     </Box>

//   );

// }

// export default Login;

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

const API_URL = 'https://viji-django-latest.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // LOGIN FUNCTION
  const handleLogin = async (e) => {

    e.preventDefault();

    if (!username.trim() || !password || !role) {
      setError('Please fill all fields');
      return;
    }

    setError('');
    setLoading(true);

    try {

      // STEP 1: GET CSRF TOKEN
      const csrfResponse = await api.get('/csrf/');

      const csrfToken = csrfResponse.data.csrfToken;

      if (!csrfToken) {
        throw new Error('CSRF token not received from backend.');
      }

      // STEP 2: LOGIN REQUEST
      const response = await api.post(
        '/login/',
        {
          username: username.trim(),
          password: password,
          role: role
        },
        {
          headers: {
            'X-CSRFToken': csrfToken
          }
        }
      );

      if (response.status === 200) {

        const userRole = response.data.role;
        const loggedUsername = response.data.username;

        sessionStorage.setItem('role', userRole);
        sessionStorage.setItem('username', loggedUsername);

        if (userRole === 'admin') {

          alert('Admin Login Successfully!');

          navigate('/admindashboard', {
            replace: true
          });

        } else if (userRole === 'customer') {

          alert('Customer Login Successfully!');

          navigate('/allproduct', {
            replace: true
          });

        } else {

          sessionStorage.removeItem('role');
          sessionStorage.removeItem('username');

          setError('Invalid user role');

        }

      }

    } catch (error) {

      console.error(
        'Login Failed:',
        error.response?.data || error
      );

      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Login failed. Please try again.';

      setError(errorMessage);

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box className="login-container">

      <Paper elevation={6} className="login-card">

        <Avatar className="login-avatar">
          <LockOutlined />
        </Avatar>

        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          sx={{ mb: 1 }}
        >
          Welcome Back
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Please login to your account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleLogin}>

          {/* USERNAME */}
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            autoComplete="username"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                )
              }
            }}
          />

          {/* ROLE SELECTION */}
          <TextField
            select
            fullWidth
            label="Select Role"
            margin="normal"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AdminPanelSettings color="action" />
                  </InputAdornment>
                )
              }
            }}
          >

            <MenuItem value="customer">
              Customer
            </MenuItem>

            <MenuItem value="admin">
              Admin
            </MenuItem>

          </TextField>

          {/* PASSWORD */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            slotProps={{
              input: {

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
                      aria-label={
                        showPassword
                          ? 'Hide password'
                          : 'Show password'
                      }
                    >
                      {showPassword
                        ? <VisibilityOff />
                        : <Visibility />
                      }
                    </IconButton>
                  </InputAdornment>
                )

              }
            }}
          />

          {/* REMEMBER ME */}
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

          {/* LOGIN BUTTON */}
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

          {/* SIGNUP LINK */}
          <Typography align="center" sx={{ mt: 3 }}>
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