import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Paper,
  InputAdornment,
  IconButton
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  Person, 
  Lock,
  ArrowBack
} from '@mui/icons-material';
import './SignIn.css';

const SignIn = ({ onSignIn, onBackToLanding }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate sign in process
    // In a real app, you would make an API call here
    console.log('Signing in with:', formData);
    
    // For demo purposes, accept any valid email/password
    onSignIn({
      email: formData.email,
      name: formData.email.split('@')[0]
    });
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box className="signin-page">
      <Container maxWidth="sm" className="signin-container">
        <Paper className="signin-paper" elevation={8}>
          {/* Header */}
          <Box className="signin-header">
            <IconButton 
              className="back-button" 
              onClick={onBackToLanding}
              size="small"
            >
              <ArrowBack />
            </IconButton>
            <Box className="logo-container">
              <Box className="logo-circle">
                <Box className="logo-document">📄</Box>
              </Box>
              <Box className="logo-text">
                <Typography variant="h5" className="logo-main">eFile</Typography>
                <Typography variant="body2" className="logo-sub">madeeasy</Typography>
              </Box>
            </Box>
          </Box>

          {/* Sign In Form */}
          <Box className="signin-form">
            <Typography variant="h4" className="signin-title">
              Welcome Back
            </Typography>
            <Typography variant="body1" className="signin-subtitle">
              Sign in to access your e-filing dashboard
            </Typography>

            <form onSubmit={handleSubmit} className="form">
              <TextField
                fullWidth
                name="email"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                className="form-field"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person className="input-icon" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                className="form-field"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock className="input-icon" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleTogglePassword}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="signin-button"
                size="large"
              >
                Sign In
              </Button>
            </form>

            <Box className="signin-footer">
              <Typography variant="body2" className="forgot-password">
                Forgot your password?
              </Typography>
              <Typography variant="body2" className="signup-link">
                Don't have an account? <span className="link">Sign up</span>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignIn;
