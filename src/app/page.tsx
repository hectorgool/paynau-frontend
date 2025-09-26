'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Box,
  Alert,
  CircularProgress,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  CheckCircle,
  Code,
  Api,
  Security,
  PhoneAndroid,
  Palette,
} from '@mui/icons-material';
import apiClient from '@/services/apiClient';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [apiMessage, setApiMessage] = useState('');

  const testApiConnection = async () => {
    setLoading(true);
    setApiStatus('idle');
    
    try {
      // Test API connection to Golang backend
      const response = await apiClient.get('/health');
      setApiStatus('success');
      setApiMessage('Successfully connected to Golang API!');
    } catch (error: any) {
      setApiStatus('error');
      setApiMessage(error.message || 'Failed to connect to API. Make sure your Golang server is running on http://localhost:8080');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Code />,
      title: 'Next.js 15 + TypeScript',
      description: 'Latest Next.js with App Router and TypeScript support',
    },
    {
      icon: <Palette />,
      title: 'Material UI (MUI)',
      description: 'Complete UI component library with custom theme',
    },
    {
      icon: <PhoneAndroid />,
      title: 'Responsive Design',
      description: 'Mobile-first responsive layout with breakpoints',
    },
    {
      icon: <Api />,
      title: 'API Client with Axios',
      description: 'Configured axios client with interceptors for Golang backend',
    },
    {
      icon: <Security />,
      title: 'JWT Authentication',
      description: 'Automatic JWT token handling and error management',
    },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to PayNau
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Modern payment platform built with Next.js and Golang
        </Typography>
        <Chip 
          label="Ready for Development" 
          color="success" 
          icon={<CheckCircle />}
          sx={{ fontSize: '1rem', py: 2 }}
        />
      </Box>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ color: 'primary.main', mr: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3">
                    {feature.title}
                  </Typography>
                </Box>
                <Typography color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            API Connection Test
          </Typography>
          <Typography color="text.secondary" paragraph>
            Test the connection to your Golang backend running on http://localhost:8080
          </Typography>
          
          <Box sx={{ mb: 3 }}>
            <Button
              variant="contained"
              onClick={testApiConnection}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <Api />}
            >
              {loading ? 'Testing Connection...' : 'Test API Connection'}
            </Button>
          </Box>

          {apiStatus !== 'idle' && (
            <Alert 
              severity={apiStatus === 'success' ? 'success' : 'error'}
              sx={{ mt: 2 }}
            >
              {apiMessage}
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Project Structure
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="API Client Service" 
                secondary="src/services/apiClient.ts - Configured with interceptors"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="TypeScript Types" 
                secondary="src/types/api.ts - API response and error types"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="Global Layout" 
                secondary="src/app/layout.tsx - MUI theme provider and header"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="Responsive Header" 
                secondary="src/components/Header.tsx - Navigation with auth support"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="Custom Theme" 
                secondary="src/utils/theme.ts - Material UI theme configuration"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </Container>
  );
}
