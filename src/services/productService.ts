import apiClient from './apiClient';
import { 
  Product, 
  CreateProductRequest, 
  UpdateProductRequest, 
  ProductSearchParams,
  ApiResponse,
  PaginatedResponse 
} from '@/types/api';

class ProductService {
  private readonly basePath = '/api/v1/products';

  // Get all products
  async getProducts(): Promise<ApiResponse<Product[]>> {
    return apiClient.get<Product[]>(this.basePath);
  }

  // Get paginated products
  async getPaginatedProducts(params?: ProductSearchParams): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.query) queryParams.append('query', params.query);
    if (params?.category) queryParams.append('category', params.category);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params?.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());

    const url = queryParams.toString() ? `${this.basePath}?${queryParams.toString()}` : this.basePath;
    return apiClient.get<PaginatedResponse<Product>>(url);
  }

  // Get product by ID
  async getProductById(id: string): Promise<ApiResponse<Product>> {
    return apiClient.get<Product>(`${this.basePath}/${id}`);
  }

  // Create new product
  async createProduct(productData: CreateProductRequest): Promise<ApiResponse<Product>> {
    return apiClient.post<Product>(this.basePath, productData);
  }

  // Update product
  async updateProduct(id: string, productData: UpdateProductRequest): Promise<ApiResponse<Product>> {
    return apiClient.put<Product>(`${this.basePath}/${id}`, productData);
  }

  // Delete product
  async deleteProduct(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${this.basePath}/${id}`);
  }

  // Search products
  async searchProducts(params: ProductSearchParams): Promise<ApiResponse<Product[]>> {
    const queryParams = new URLSearchParams();
    
    if (params.query) queryParams.append('query', params.query);
    if (params.category) queryParams.append('category', params.category);
    if (params.status) queryParams.append('status', params.status);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());

    return apiClient.get<Product[]>(`${this.basePath}/search?${queryParams.toString()}`);
  }
}

// Create and export a singleton instance
const productService = new ProductService();
export default productService;
