'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  CircularProgress,
  Stack,
} from '@mui/material';
import { Product, CreateProductRequest, UpdateProductRequest } from '@/types/api';
import productService from '@/services/productService';
import { useNotification } from '@/contexts/NotificationContext';

interface ProductDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  product?: Product | null;
  isEditing: boolean;
}

interface FormData {
  name: string;
  description: string;
  price: string;
  category: string;
  stock: string;
  sku: string;
  status: 'active' | 'inactive';
}

interface FormErrors {
  name?: string;
  description?: string;
  price?: string;
  category?: string;
  stock?: string;
  sku?: string;
}

const ProductDialog: React.FC<ProductDialogProps> = ({
  open,
  onClose,
  onSave,
  product,
  isEditing,
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    sku: '',
    status: 'active',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const { showNotification } = useNotification();

  // Reset form when dialog opens/closes or product changes
  useEffect(() => {
    if (open) {
      if (isEditing && product) {
        setFormData({
          name: product.name,
          description: product.description,
          price: product.price.toString(),
          category: product.category,
          stock: product.stock.toString(),
          sku: product.sku,
          status: product.status,
        });
      } else {
        setFormData({
          name: '',
          description: '',
          price: '',
          category: '',
          stock: '',
          sku: '',
          status: 'active',
        });
      }
      setErrors({});
    }
  }, [open, product, isEditing]);

  const handleInputChange = (field: keyof FormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSelectChange = (field: keyof FormData) => (
    event: any
  ) => {
    const value = event.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required field validations
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    if (!formData.sku.trim()) {
      newErrors.sku = 'SKU is required';
    }

    // Price validation
    const price = parseFloat(formData.price);
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(price) || price < 0) {
      newErrors.price = 'Price must be a valid positive number';
    }

    // Stock validation
    const stock = parseInt(formData.stock);
    if (!formData.stock.trim()) {
      newErrors.stock = 'Stock is required';
    } else if (isNaN(stock) || stock < 0) {
      newErrors.stock = 'Stock must be a valid non-negative number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price),
        category: formData.category.trim(),
        stock: parseInt(formData.stock),
        sku: formData.sku.trim(),
        status: formData.status,
      };

      if (isEditing && product) {
        await productService.updateProduct(product.id, productData as UpdateProductRequest);
      } else {
        await productService.createProduct(productData as CreateProductRequest);
      }

      onSave();
    } catch (err: any) {
      showNotification(
        err.message || `Failed to ${isEditing ? 'update' : 'create'} product`,
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {isEditing ? 'Edit Product' : 'Create New Product'}
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField
              fullWidth
              label="Product Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              error={!!errors.name}
              helperText={errors.name}
              disabled={loading}
              required
            />
            <TextField
              fullWidth
              label="SKU"
              value={formData.sku}
              onChange={handleInputChange('sku')}
              error={!!errors.sku}
              helperText={errors.sku}
              disabled={loading}
              required
            />
          </Box>

          <TextField
            fullWidth
            label="Description"
            value={formData.description}
            onChange={handleInputChange('description')}
            error={!!errors.description}
            helperText={errors.description}
            disabled={loading}
            multiline
            rows={3}
            required
          />

          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField
              fullWidth
              label="Category"
              value={formData.category}
              onChange={handleInputChange('category')}
              error={!!errors.category}
              helperText={errors.category}
              disabled={loading}
              required
            />
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={formData.status}
                label="Status"
                onChange={handleSelectChange('status')}
                disabled={loading}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField
              fullWidth
              label="Price"
              type="number"
              value={formData.price}
              onChange={handleInputChange('price')}
              error={!!errors.price}
              helperText={errors.price}
              disabled={loading}
              inputProps={{ min: 0, step: 0.01 }}
              required
            />
            <TextField
              fullWidth
              label="Stock"
              type="number"
              value={formData.stock}
              onChange={handleInputChange('stock')}
              error={!!errors.stock}
              helperText={errors.stock}
              disabled={loading}
              inputProps={{ min: 0, step: 1 }}
              required
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDialog;
