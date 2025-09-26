'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  CardActions,
  Divider,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  ShoppingCart as ShoppingCartIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { Order, Product } from '@/types/api';
import orderService from '@/services/orderService';
import productService from '@/services/productService';
import { useNotification } from '@/contexts/NotificationContext';

const OrdersPage: React.FC = () => {
  // State for orders
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State for products
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  // State for filtering
  const [filterProduct, setFilterProduct] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  // State for order creation dialog
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [creatingOrder, setCreatingOrder] = useState(false);

  const { showNotification } = useNotification();

  // Load data on component mount
  useEffect(() => {
    loadOrders();
    loadProducts();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderService.getOrders();
      setOrders(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load orders');
      showNotification('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await productService.getProducts();
      // Only show active products with stock > 0
      const availableProducts = response.data.filter(
        product => product.status === 'active' && product.stock > 0
      );
      setProducts(availableProducts);
    } catch (err: any) {
      showNotification('Failed to load products', 'error');
    }
  };

  const handleCreateOrder = () => {
    setSelectedProduct(null);
    setQuantity(1);
    setOrderDialogOpen(true);
  };

  const handleConfirmOrder = async () => {
    if (!selectedProduct) {
      showNotification('Please select a product', 'error');
      return;
    }

    if (quantity <= 0) {
      showNotification('Quantity must be greater than 0', 'error');
      return;
    }

    if (quantity > selectedProduct.stock) {
      showNotification(`Insufficient stock. Available: ${selectedProduct.stock}`, 'error');
      return;
    }

    setCreatingOrder(true);

    try {
      await orderService.createOrder({
        productId: selectedProduct.id,
        quantity: quantity,
      });

      // Update product stock locally
      setProducts(prevProducts =>
        prevProducts.map(product =>
          product.id === selectedProduct.id
            ? { ...product, stock: product.stock - quantity }
            : product
        ).filter(product => product.stock > 0) // Remove products with 0 stock
      );

      setOrderDialogOpen(false);
      loadOrders(); // Reload orders to show the new one
      showNotification('Order created successfully', 'success');
    } catch (err: any) {
      showNotification(err.message || 'Failed to create order', 'error');
    } finally {
      setCreatingOrder(false);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    try {
      await orderService.deleteOrder(orderId);
      loadOrders();
      showNotification('Order deleted successfully', 'success');
    } catch (err: any) {
      showNotification(err.message || 'Failed to delete order', 'error');
    }
  };

  const handleFilterByProduct = async () => {
    if (!filterProduct) {
      loadOrders();
      return;
    }

    try {
      setLoading(true);
      const response = await orderService.getOrdersByProduct(filterProduct);
      setOrders(response.data);
    } catch (err: any) {
      showNotification('Failed to filter orders by product', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterByDateRange = async () => {
    if (!startDate || !endDate) {
      showNotification('Please select both start and end dates', 'error');
      return;
    }

    try {
      setLoading(true);
      const response = await orderService.getOrdersByDateRange({
        startDate,
        endDate,
      });
      setOrders(response.data);
    } catch (err: any) {
      showNotification('Failed to filter orders by date range', 'error');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilterProduct('');
    setStartDate('');
    setEndDate('');
    loadOrders();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'shipped': return 'primary';
      case 'delivered': return 'success';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  if (loading && orders.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Orders
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Order Creation Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Create New Order
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateOrder}
            disabled={products?.length === 0}
          >
            {products?.length === 0 ? 'No Products Available' : 'Create Order'}
          </Button>
        </CardContent>
      </Card>

      {/* Filters Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filter Orders
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'center' }}>
            <Box sx={{ minWidth: 200, flex: 1 }}>
              <FormControl fullWidth>
                <InputLabel>Filter by Product</InputLabel>
                <Select
                  value={filterProduct}
                  label="Filter by Product"
                  onChange={(e) => setFilterProduct(e.target.value)}
                >
                  <MenuItem value="">All Products</MenuItem>
                  {products?.map((product) => (
                    <MenuItem key={product.id} value={product.id}>
                      {product.name} ({product.sku})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ minWidth: 150 }}>
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box sx={{ minWidth: 150 }}>
              <TextField
                fullWidth
                label="End Date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box display="flex" gap={1}>
              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={filterProduct ? handleFilterByProduct : handleFilterByDateRange}
                disabled={!filterProduct && (!startDate || !endDate)}
              >
                Filter
              </Button>
              <Button variant="text" onClick={clearFilters}>
                Clear
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Unit Price</TableCell>
              <TableCell>Total Price</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No orders available
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              orders?.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>{order.id.slice(0, 8)}...</TableCell>
                  <TableCell>{order.productName}</TableCell>
                  <TableCell>{order.productSku}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>{formatPrice(order.unitPrice)}</TableCell>
                  <TableCell>{formatPrice(order.totalPrice)}</TableCell>
                  <TableCell>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{formatDate(order.createdAt)}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteOrder(order.id)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Create Order Dialog */}
      <Dialog open={orderDialogOpen} onClose={() => setOrderDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Order</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Select Product</InputLabel>
              <Select
                value={selectedProduct?.id || ''}
                label="Select Product"
                onChange={(e) => {
                  const product = products.find(p => p.id === e.target.value);
                  setSelectedProduct(product || null);
                  setQuantity(1); // Reset quantity when product changes
                }}
              >
                {products?.map((product) => (
                  <MenuItem key={product.id} value={product.id}>
                    {product.name} - {formatPrice(product.price)} (Stock: {product.stock})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedProduct && (
              <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Selected Product Details:
                </Typography>
                <Typography variant="body2">
                  <strong>Name:</strong> {selectedProduct.name}
                </Typography>
                <Typography variant="body2">
                  <strong>SKU:</strong> {selectedProduct.sku}
                </Typography>
                <Typography variant="body2">
                  <strong>Price:</strong> {formatPrice(selectedProduct.price)}
                </Typography>
                <Typography variant="body2">
                  <strong>Available Stock:</strong> {selectedProduct.stock}
                </Typography>
              </Box>
            )}

            <TextField
              fullWidth
              label="Quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              inputProps={{ 
                min: 1, 
                max: selectedProduct?.stock || 1,
                step: 1 
              }}
              disabled={!selectedProduct}
              helperText={selectedProduct ? `Max: ${selectedProduct.stock}` : 'Select a product first'}
            />

            {selectedProduct && quantity > 0 && (
              <Box sx={{ mt: 2, p: 2, bgcolor: 'primary.50', borderRadius: 1 }}>
                <Typography variant="subtitle2">
                  Order Summary:
                </Typography>
                <Typography variant="body2">
                  Total: {formatPrice(selectedProduct.price * quantity)}
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOrderDialogOpen(false)} disabled={creatingOrder}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmOrder}
            variant="contained"
            disabled={!selectedProduct || quantity <= 0 || creatingOrder}
            startIcon={creatingOrder ? <CircularProgress size={20} /> : <ShoppingCartIcon />}
          >
            {creatingOrder ? 'Creating...' : 'Confirm Order'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrdersPage;
