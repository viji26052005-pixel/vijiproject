import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

const API_URL = 'https://viji-django-latest.onrender.com';

function Logout() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post(
                `${API_URL}/logout/`,
                {},
                { withCredentials: true }
            );

            sessionStorage.removeItem('username');
            sessionStorage.removeItem('role');

            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error.response?.data || error.message);
        }
    };

    return (
        <Button variant="contained" color="error" onClick={handleLogout}>
            Logout
        </Button>
    );
}

export default Logout;